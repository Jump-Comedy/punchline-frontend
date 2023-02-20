import {useSelector} from "react-redux";
import {selectCustomer} from "../store/user-slice";
import {useEffect, useState} from "react";
import {Customer} from "@medusajs/medusa";
import {useMedusa} from "./medusa";
import {replaceCart, selectCartId, selectCartState} from "../store/cart-slice";
import {useAppDispatch} from "../store/store";

export function useStoreUser() {
    const storeUser = useSelector(selectCustomer)
    const [loggedIn, setLoggedIn] = useState(false)
    const [customer, setCustomer] = useState<Customer | undefined>()
    const [email, setEmail] = useState<string>()
    const [picture, setPicture] = useState<string>()
    const {medusa} = useMedusa()
    const cartId = useSelector(selectCartId);
    const dispatch = useAppDispatch();

    useEffect(() => {
        if (storeUser === undefined || cartId == undefined) return
        setLoggedIn(storeUser.isLoggedIn)
        if (storeUser.isLoggedIn) {
            setCustomer(storeUser.customer)
            setEmail(storeUser.email)
            setPictureVar(storeUser.customer as Customer)
            medusa.carts.update(cartId, {
                customer_id: storeUser.customer?.id
            }).then(({cart}) => {
                if (cart) {
                    dispatch(replaceCart(cart))
                }
            })
        }
    }, [storeUser, cartId])

    const setPictureVar = (c: Customer) => {
        let picture = 'https://images.unsplash.com/photo-1586374579358-9d19d632b6df?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=300&q=80'
        const profile = c?.metadata?.profile as any
        if (profile && profile.picture) {
            picture = profile.picture;
        }
        setPicture(picture)
    }

    return {loggedIn, customer, email, picture}
}