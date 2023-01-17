import {createSlice} from "@reduxjs/toolkit";
import {AppState} from "./store";
import {User} from "@medusajs/medusa";
import {StoreUser} from "../models/models";


export interface UserState {
    admin: User | undefined
    customer: StoreUser

}

const initialState: UserState = {
    admin: undefined,
    customer: {isLoggedIn: false, email: undefined, customer: undefined}
};

// @ts-ignore TODO
const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setAdmin(state, action) {
            state.admin = action.payload
        },
        setCustomer(state, action) {
            state.customer = action.payload
        }
    }
});

export const selectAdmin = (state: AppState): User | undefined => state.user.admin;
export const selectCustomer = (state: AppState): StoreUser => state.user.customer;


export const {setAdmin, setCustomer} = userSlice.actions;

export default userSlice.reducer
