import React, {ReactElement, useEffect, useState} from 'react'
import {useRouter} from 'next/router'

import StoreLayout from "../../../../components/layout/store-layout";
import {useLazyGetOrderByCartIdQuery} from "../../../../store/apiSlice";
import {Order} from "@medusajs/medusa";
import OrderTotals from "../../../../components/order-totals";
import OrderItems from "../../../../components/order-items";
import {NextPageWithLayout} from "../../../_app";
import {OrderCompleteTracker} from "../../../../components/order-complete-tracker";
import AnalyticsCodeSnippet from "../../../../components/analytics-code";
import {Product} from "../../../../models/models";


const Page: NextPageWithLayout = () => {

    const router = useRouter()
    const {cartId} = router.query
    const [getOrderByCartId] = useLazyGetOrderByCartIdQuery()
    const [order, setOrder] = useState<Order | undefined>();



    useEffect(() => {
        if (cartId) {
            const load = async () => {
                const orderByCardIdResult = await getOrderByCartId(cartId as string)
                setOrder(orderByCardIdResult.data)
            }
            load()
        }
    }, [cartId, getOrderByCartId])
    if (order === undefined) return <></>;
    return <main className="bg-white px-4 pt-16 pb-24 sm:px-6 sm:pt-24 lg:px-8 lg:py-32">
                <div className="max-w-3xl mx-auto">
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
                </div>
                <OrderCompleteTracker order={order}/>
                {order.items.map(item => <AnalyticsCodeSnippet key={item.id} entity={ (item.variant.product as Product).account}/>)}
            </main>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return <StoreLayout>{page}</StoreLayout>
}