import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import Medusa from "@medusajs/medusa-js";
import {AppState} from "./store";
import {Cart} from "@medusajs/medusa";

const medusa = new Medusa({baseUrl: process.env.NEXT_PUBLIC_MEDUSA_BASE_URL as string, maxRetries: 3});

export const addLineItemToCart = createAsyncThunk('medusa/carts/add-line-item', async (lineItem: any) => {
    const cartId = localStorage.getItem("cartId") as string;
    await medusa.carts.lineItems.create(cartId, lineItem);
    const response = await medusa.carts.retrieve(cartId);
    return response.cart;
})

export const completeCart = createAsyncThunk('medusa/carts/complete', async (): Promise<Cart> => {
    const cartId = localStorage.getItem("cartId") as string;
    try {
        console.log("completing cart")
        await medusa.carts.complete(cartId)
        console.log("cart completed")
    } catch (e) {
        console.log("e is ", e)
    }
    console.log("removing cartId ", localStorage.getItem("cartId"))
    localStorage.removeItem("cartId")
    console.log("removed cartId ", localStorage.getItem("cartId"))

    return await createOrFetchCart();
})

export const fetchCart = createAsyncThunk('medusa/carts/fetch', async (): Promise<Cart>  => {
    return await createOrFetchCart();
})

const createOrFetchCart = async (): Promise<Cart>  => {
    const cartId = localStorage.getItem("cartId");
    if (!cartId) {
        try {
            const response = await medusa.carts.create()
            localStorage.setItem("cartId", response.cart.id)
            console.log("new cart created", response.cart.id)
            console.log("returning 0", response.cart)
            return response.cart as Cart;
        } catch (e) {
            console.log("not able to create cart when no card id found in local storage")
            throw e;
        }
    } else {
        try {
            const response = await medusa.carts.retrieve(cartId)
            return response.cart as Cart;
        } catch (e) {
            console.log("not able to retrieve cart when cart id found, creating new one")
            try {
                const response = await medusa.carts.create()
                localStorage.setItem("cartId", response.cart.id)

                return response.cart as Cart;
            } catch (e) {
                console.log("could not create cart after trying retrieval first")
                throw e;
            }
        }
    }
}

export interface CartState {
    cart: {};
    status: 'idle' | 'loading' | 'succeeded' | 'failed',
    error: string | null | undefined
}

const initialState: CartState = {
    cart: {items: [], total: 0, subtotal: 0},
    status: 'idle',
    error: null
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        replaceCart(state, action) {
            state.cart = action.payload;
        }
    },
    extraReducers(builder) {
        builder
            .addCase(fetchCart.pending, (state, action) => {
                state.status = 'loading'
            })
            .addCase(fetchCart.fulfilled, (state, action) => {
                state.status = 'succeeded'
                // Add any fetched posts to the array
                // @ts-ignore TODO
                state.cart = action.payload
            })
            .addCase(fetchCart.rejected, (state, action) => {
                state.status = 'failed'
                state.error = action.error.message
            })
            .addCase(addLineItemToCart.pending, (state, action) => {
                state.status = 'loading'
            })
            .addCase(addLineItemToCart.fulfilled, (state, action) => {
                state.status = 'succeeded'
                state.cart = action.payload
            })
            .addCase(addLineItemToCart.rejected, (state, action) => {
                state.status = 'failed'
                state.error = action.error.message
            })
            .addCase(completeCart.pending, (state, action) => {
                state.status = 'loading'
            })
            .addCase(completeCart.fulfilled, (state, action) => {
                state.status = 'succeeded'
                // Add any fetched posts to the array
                state.cart = action.payload
            })
            .addCase(completeCart.rejected, (state, action) => {
                state.status = 'failed'
                state.error = action.error.message
            })
    }
});

export const selectCartState = (state: AppState): Partial<Cart> => state.cart.cart;

export default cartSlice.reducer

export const {replaceCart} = cartSlice.actions;



