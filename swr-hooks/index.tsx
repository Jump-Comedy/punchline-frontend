import useSWR from "swr";
import Medusa from "@medusajs/medusa-js";
const medusa = new Medusa({baseUrl: "http://localhost:9000", maxRetries: 3});

const productsFetcher = async () => {
    return await medusa.products.list().then(({ products }) => products)
}
export function useProducts () {
    const { data, error } = useSWR(`get-products`, productsFetcher)
    return {
        products: data
    }
}

const cartFetcher = async () => {
    const cartId = localStorage.getItem("cartId");
    if (!cartId) {
        return await medusa.carts.create().then(({cart}) => {
            localStorage.setItem("cartId", cart.id)
        } ).catch(e => {
            console.log("not able to create cart when no card id found in local storage")
        });
    } else {
        return await medusa.carts.retrieve(cartId)
            .then(({cart}) =>  cart).catch(async (e) => {
                console.log("not able to retrieve cart when cart id found, creating new one")
                await medusa.carts.create().then(({cart}) => {
                    localStorage.setItem("cartId", cart.id)
                    return cart
                } ).catch(e => {
                    console.log("could not create cart after trying retrieval first")
                })
            })
    }
}

export function useCart () {
    const { data, error } = useSWR(`get-cart`, cartFetcher)
    return {
        cart: data
    }
}

export function useMedusa () {

    return {
        medusa: medusa
    }
}