import {useSelector} from "react-redux";
import {selectCustomer} from "../store/user-slice";
import {useEffect, useState} from "react";
import {Customer} from "@medusajs/medusa";

export function useStoreUser() {
    const storeUser = useSelector(selectCustomer)
    const [loggedIn, setLoggedIn] = useState(false)
    const [customer, setCustomer] = useState<Customer | undefined>()
    const [email, setEmail] = useState<string>()
    useEffect(() => {
        if (storeUser === undefined) return
        setLoggedIn(storeUser.isLoggedIn())
        if (storeUser.isLoggedIn()) {
            setCustomer(storeUser.getCustomer())
            setEmail(storeUser.getEmail())
        }
    }, [storeUser])

    return {loggedIn, customer, email}
}