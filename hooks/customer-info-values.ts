import {useStoreUser} from "./store-user";
import {useEffect, useState} from "react";
import {CartCustomerValues} from "../app/store/cart/page";

export default function useCustomerInfoValues() {

    const {loggedIn, customer} = useStoreUser()
    const [customerInfoInitialValues, setCustomerInfoInitialValues] = useState<CartCustomerValues>({
        firstName: "",
        lastName: "",
        email: "",
        termsOfService: false,
        marketing: false

    })

    useEffect(() => {
        if (loggedIn) {
            setCustomerInfoInitialValues({
                email: customer?.email as string,
                firstName: customer?.first_name as string,
                lastName: customer?.last_name as string,
                termsOfService: false,
                marketing: false
            })
        }
    }, [loggedIn])


    return {customerInfoInitialValues, setCustomerInfoInitialValues, loggedIn}


}