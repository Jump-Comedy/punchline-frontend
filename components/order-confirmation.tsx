"use client";
import React, {useEffect, useState} from 'react'
import {useLazyGetOrderByCartIdQuery} from "../store/apiSlice";
import {Order} from "@medusajs/medusa";
import OrderItems from "./order-items";
import OrderTotals from "./order-totals";
import {OrderCompleteTracker} from "./order-complete-tracker";
import AnalyticsCodeSnippet from "./analytics-code";
import {Product} from "../models/models";
import Image from "next/image";



export default function OrderConfirmation({cartId}: {cartId: string}) {

    const [getOrderByCartId] = useLazyGetOrderByCartIdQuery()
    const [order, setOrder] = useState<Order | undefined>();

    useEffect(() => {
        if (cartId) {
            const load = async () => {
                const orderByCardIdResult = await getOrderByCartId(cartId)
                setOrder(orderByCardIdResult.data)
            }
            load()
        }
    }, [cartId, getOrderByCartId])
    if (order === undefined) return <></>;
    return <>
        <div className={"grid grid-cols-1 sm:grid-cols-2 gap-8"}>
        <div className="max-w-xl">
            <h1 className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Thank you!</h1>
            <p className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">It&apos;s on the way!</p>
            <p className="mt-2 text-base text-gray-500">Your tickets will be emailed to you in the next few minutes.</p>

            <dl className="mt-12 text-sm font-medium">
                <dt className="text-gray-900">Order Number</dt>
                <dd className="text-indigo-600 mt-2 text-3xl">{order.display_id}</dd>
            </dl>
            <div className={"my-2"}><a href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/store/c/orders/${order.id}/download-apple-passes`}><Image src={'https://i.imgur.com/Ku8sg0u.png'} alt={'Add to Apple Wallet'} width={125} height={39}/></a></div>

            {order.items.filter(i => !!(i.variant.product as Product).account.orderCompleteMessage).map(item => <p key={`${item.id}-message`} className={"mt-4 text-gray-500 text-sm"}>
                {(item.variant.product as Product).account.orderCompleteMessage}
            </p>)}
            <p className={"mt-4 text-gray-500 text-sm"}>
                If you did not receive your tickets you can download them by from your account. Even if you don&apos;t
                have an account yet, you can create one with the same email you used to order and download your tickets anytime.
                For any support, please contact info@mycomedytickets.com.
            </p>

        </div>

        <section aria-labelledby="order-heading" className="mt-10 sm:mt-0 border-t border-gray-200 sm:border-none">
            <h2 id="order-heading" className="sr-only">
                Your order
            </h2>

            <h3 className="sr-only">Items</h3>
            <OrderItems order={order}/>

            <div className="sm:ml-40 sm:pl-6">
                <h3 className="sr-only">Summary</h3>
                <OrderTotals order={order}/>
            </div>
        </section>
        </div>
        <OrderCompleteTracker order={order}/>
        {order.items.map(item => <AnalyticsCodeSnippet order={order} key={item.id} entity={ (item.variant.product as Product).account}/>)}

    </>

}
