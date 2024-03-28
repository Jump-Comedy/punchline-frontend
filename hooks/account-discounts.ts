import {useEffect, useState} from "react";
import {Discount} from "@medusajs/medusa";
import {useLazyGetDiscountsByAccountIdQuery} from "../store/apiSlice";
import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";

export default function useAccountDiscounts() {
    const account = useSelector(selectAccount)
    const [getDiscountsByAccountId] = useLazyGetDiscountsByAccountIdQuery()
    const [discounts, setDiscounts] = useState<Discount[]>([])
    const [render, setRender] = useState(0)

    useEffect(() => {
        if (!account) return
        const load = async () => {
            const discounts = (await getDiscountsByAccountId(account.id)).data
            setDiscounts(discounts as Discount[])
        }
        load()
    }, [render, getDiscountsByAccountId, account])

    return {discounts, refetch: () => setRender(r => r + 1)}
}
