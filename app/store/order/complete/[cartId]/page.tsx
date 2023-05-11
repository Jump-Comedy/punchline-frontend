"use client";
import React, {useEffect, useState} from 'react'
import {useLazyGetOrderByCartIdQuery} from "../../../../../store/apiSlice";
import {Order} from "@medusajs/medusa";
import OrderTotals from "../../../../../components/order-totals";
import OrderItems from "../../../../../components/order-items";
import {OrderCompleteTracker} from "../../../../../components/order-complete-tracker";
import AnalyticsCodeSnippet from "../../../../../components/analytics-code";
import {Product} from "../../../../../models/models";


export default function Page({params}: any) {

    const [getOrderByCartId] = useLazyGetOrderByCartIdQuery()
    const [order, setOrder] = useState<Order | undefined>();

    useEffect(() => {
        if (params.cartId) {
            const load = async () => {
                const orderByCardIdResult = await getOrderByCartId(params.cartId)
                setOrder(orderByCardIdResult.data)
            }
            load()
        }
    }, [params.cartId, getOrderByCartId])
    if (order === undefined) return <></>;
    return <div className="max-w-3xl mx-auto">
                    <div className="max-w-xl">
                        <h1 className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Thank you!</h1>
                        <p className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">It&apos;s on the way!</p>
                        <p className="mt-2 text-base text-gray-500">Your tickets will be emailed to you in the next few minutes.</p>

                        <dl className="mt-12 text-sm font-medium">
                            <dt className="text-gray-900">Order Number</dt>
                            <dd className="text-indigo-600 mt-2">{order.display_id}</dd>
                        </dl>
                    </div>

                    <section aria-labelledby="order-heading" className="mt-10 border-t border-gray-200">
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
                    <OrderCompleteTracker order={order}/>
                    {order.items.map(item => <AnalyticsCodeSnippet key={item.id} entity={ (item.variant.product as Product).account}/>)}

                </div>

}
