import {useEffect, useState} from "react";
import {Discount} from "@medusajs/medusa";
import {useLazyGetDiscountsByProductIdQuery} from "../store/apiSlice";

export default function useProductDiscounts(productId: string) {
    const [getDiscountsByProductId] = useLazyGetDiscountsByProductIdQuery()
    const [discounts, setDiscounts] = useState<Discount[]>([])
    const [render, setRender] = useState(0)

    useEffect(() => {
        const load = async () => {
            const discounts = (await getDiscountsByProductId(productId)).data
            setDiscounts(discounts as Discount[])
        }
        load()
    }, [render, getDiscountsByProductId])

    return {discounts, refetch: () => setRender(r => r + 1)}

}
