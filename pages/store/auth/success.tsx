import {useEffect} from "react";
import {useRouter} from "next/router";
import {useLazyGetCustomerUserQuery} from "../../../store/apiSlice";
import {setCustomer} from "../../../store/user-slice";
import {useAppDispatch} from "../../../store/store";
import {INITIATED_AUTH_FROM_PATH} from "../../../models/models";
import {Customer} from "@medusajs/medusa";
export default function AuthSuccess() {
    const [getCustomerUser] = useLazyGetCustomerUserQuery()
    const dispatch = useAppDispatch()
    const router = useRouter()
    useEffect(() => {
        const load = async () => {
            const result: Customer = (await getCustomerUser()).data as Customer
            if (result) {
                await dispatch(setCustomer(result))
                const initiatedAuthFromPath = localStorage.getItem(INITIATED_AUTH_FROM_PATH)
                localStorage.removeItem(INITIATED_AUTH_FROM_PATH)
                router.push(initiatedAuthFromPath ? initiatedAuthFromPath : "/")
            }
        }
        load()
    }, [dispatch, getCustomerUser, router])
    return <></>
}