import {useEffect, useState} from 'react'
import {useRouter} from 'next/router'

import StoreLayout from "../../../../components/layout/store-layout";
import {useLazyGetOrderByCartIdQuery, useLazyGetOrderNumberByOrderIdQuery} from "../../../../store/apiSlice";
import {Order} from "@medusajs/medusa";
import Image from "next/image";
import {formatRegionAmount} from "../../../../utils/price";


export default function OrderComplete() {
    const router = useRouter()
    const {cartId} = router.query
    const [getOrderByCartId] = useLazyGetOrderByCartIdQuery()
    const [getOrderNumberByOrderId] = useLazyGetOrderNumberByOrderIdQuery();
    const [order, setOrder] = useState<Order | undefined>();
    const [orderNumber, setOrderNumber] = useState<string | undefined>();



    useEffect(() => {
        if (cartId) {
            const load = async () => {
                const orderByCardIdResult = await getOrderByCartId(cartId as string)
                setOrder(orderByCardIdResult.data)
                const orderNumberByOrderIdResult = await getOrderNumberByOrderId(orderByCardIdResult.data?.id as string);
                setOrderNumber(orderNumberByOrderIdResult.data)
            }
            load()
        }
    }, [cartId, getOrderByCartId, getOrderNumberByOrderId])
    if (order === undefined || orderNumber === undefined) return;
    return <StoreLayout>
            <main className="bg-white px-4 pt-16 pb-24 sm:px-6 sm:pt-24 lg:px-8 lg:py-32">
                <div className="max-w-3xl mx-auto">
                    <div className="max-w-xl">
                        <h1 className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Thank you!</h1>
                        <p className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">It&apos;s on the way!</p>
                        <p className="mt-2 text-base text-gray-500">Your tickets will be emailed to you in the next few minutes.</p>

                        <dl className="mt-12 text-sm font-medium">
                            <dt className="text-gray-900">Order Number</dt>
                            <dd className="text-indigo-600 mt-2">{orderNumber}</dd>
                        </dl>
                    </div>

                    <section aria-labelledby="order-heading" className="mt-10 border-t border-gray-200">
                        <h2 id="order-heading" className="sr-only">
                            Your order
                        </h2>

                        <h3 className="sr-only">Items</h3>
                        {order.items.map((item) => (
                            <div key={item.id} className="py-10 border-b border-gray-200 flex space-x-6">
                                {item.variant.product.thumbnail && <Image
                                    width={300}
                                    height={200}
                                    alt={"Product Image"}
                                    src={item.variant.product.thumbnail as string}
                                    className="flex-none w-20 h-20 object-center object-cover bg-gray-100 rounded-lg sm:w-40 sm:h-40"
                                />}
                                <div className="flex-auto flex flex-col">
                                    <div>
                                        <h4 className="font-medium text-gray-900">
                                            <a href={item.variant.product.id}>{item.variant.product.title}</a>
                                        </h4>
                                        <p className="mt-2 text-sm text-gray-600">{item.variant.product.description}</p>
                                    </div>
                                    <div className="mt-6 flex-1 flex items-end">
                                        <dl className="flex text-sm divide-x divide-gray-200 space-x-4 sm:space-x-6">
                                            <div className="flex">
                                                <dt className="font-medium text-gray-900">Quantity</dt>
                                                <dd className="ml-2 text-gray-700">{item.quantity}</dd>
                                            </div>
                                            <div className="pl-4 flex sm:pl-6">
                                                <dt className="font-medium text-gray-900">Price</dt>
                                                <dd className="ml-2 text-gray-700">{formatRegionAmount(order?.region, item.unit_price)}</dd>
                                            </div>
                                        </dl>
                                    </div>
                                </div>
                            </div>
                        ))}

                        <div className="sm:ml-40 sm:pl-6">
                            <h3 className="sr-only">Summary</h3>

                            <dl className="space-y-6 border-t border-gray-200 text-sm pt-10">
                                <div className="flex justify-between">
                                    <dt className="font-medium text-gray-900">Subtotal</dt>
                                    <dd className="text-gray-700">{formatRegionAmount(order.region, order.subtotal)}</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="font-medium text-gray-900">Tax</dt>
                                    <dd className="text-gray-700">{formatRegionAmount(order.region, order.tax_total)}</dd>
                                </div>
                                <div className="flex justify-between">
                                    <dt className="font-medium text-gray-900">Total</dt>
                                    <dd className="text-gray-900">{formatRegionAmount(order.region, order.total)}</dd>
                                </div>
                            </dl>
                        </div>
                    </section>
                </div>
            </main>
    </StoreLayout>
}