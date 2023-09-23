"use client"
import {useEffect, useState} from "react";
import {useMedusa} from "../../../../hooks/medusa";
import {useRouter} from "next/navigation";
import {POS_CART_CONTEXT_KEY} from "../../../../utils/pos";
import {useGetPosLocationByLocationIdentifierMutation} from "../../../../store/apiSlice";
import {useCartId} from "../../../../hooks/cart-id";


export default function Page({params}: any) {

    const router = useRouter()
    const cartId = useCartId()
    const {medusa} = useMedusa()
    const [message, setMessage] = useState<string>()
    const [getPosLocationByLocationIdentifier] = useGetPosLocationByLocationIdentifierMutation()

    useEffect(() => {
        if (!cartId) return
        const load = async () => {
            const posLocation = await getPosLocationByLocationIdentifier(params.locationIdentifier).unwrap()
            await medusa.carts.update(cartId as string, {context: {[POS_CART_CONTEXT_KEY]: {posLocation: posLocation}}})
            setMessage(`POS location set as ${params.locationIdentifier}, redirecting to store...`)
            router.push("/")
        }
        load()
    }, [cartId])

    if (!message) return <>Loading...</>
    return <div>{message}</div>
}