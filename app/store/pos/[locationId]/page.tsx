"use client"
import {useSelector} from "react-redux";
import {selectCartState} from "../../../../store/cart-slice";
import {useEffect, useState} from "react";
import {useMedusa} from "../../../../hooks/medusa";
import {useRouter} from "next/router";



export default function Page({params}: any) {

    const router = useRouter()
    const cart = useSelector(selectCartState)
    const {medusa} = useMedusa()
    const [message, setMessage] = useState<string>()

    useEffect(() => {
        if (!cart) return
        medusa.carts.update(cart.id as string, {context: {posLocationId: params.locationId}}).then(() => {
            setMessage(`POS location set as ${params.locationId}, redirecting to store...`)
            router.push("/store")
        }).catch((e: any) => {
            setMessage(e.message)
        })
    }, [cart])

    if (!message) return <>Loading...</>
    return <div>{message}</div>



}