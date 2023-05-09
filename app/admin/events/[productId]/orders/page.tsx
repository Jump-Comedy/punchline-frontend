"use client";
import * as React from "react";
import {useEffect, useState} from "react";
import {useLazyEncryptStringQuery, useLazyGetOrdersByProductIdQuery} from "../../../../../store/apiSlice";
import {Order} from "@medusajs/medusa";
import {formatDate} from "../../../../../utils/date";
import {getVariantDisplayTitle} from "../../../../../components/variant-info";
import Link from "next/link";
import Head from "next/head";
import CustomerBasicInfo from "../../../../../components/customer-basic-info";
import {PageName} from "../../../../../components/page-name";


const itemsInfo = (order: Order) => {
    const result = order.items.map(i => <div key={i.id}>{getVariantDisplayTitle(i.variant, false)} <span className={"badge"}>{i.quantity}</span></div>)
    return <>{result}</>
}
export default function Page({params}: any) {

    const [getOrdersByProductId] = useLazyGetOrdersByProductIdQuery()
    const [orders, setOrders] = useState<Order[]>([])
    const [encryptString] = useLazyEncryptStringQuery()
    const [encryptedProductId, setEncryptedProductId] = useState("")

    useEffect(() => {
        const load = async () => {
            const orders = (await getOrdersByProductId(params.productId)).data
            setOrders(orders as Order[])

            const result = (await encryptString(params.productId)).data?.value
            setEncryptedProductId(result as string)

        }

        load()
    }, [getOrdersByProductId])

    return <>
        <Head>
            <title>Event Orders</title>
        </Head>

        Public Sales Link:
        <input className={"input input-bordered w-full"} type={"text"} value={`${window.location.protocol}://${window.location.hostname}/store/product/${encodeURIComponent(encryptedProductId)}/sales-summary`} onClick={(e: any) => e.target.select()}/>

        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li>Event Orders</li>
            </ul>
        </div>
        <PageName title={"View Orders"}/>
        {orders && orders.length !== 0 ? <div className="overflow-x-auto">
            <table className="table w-full">
                <thead>
                <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Showtime/Qty</th>
                    <th>Order Date</th>
                </tr>
                </thead>
                <tbody>
                {orders.map(o => (
                    <tr key={o.id}>
                        <td>{o.display_id}</td>
                        <td><CustomerBasicInfo customer={o.customer}/></td>
                        <td>{itemsInfo(o)}</td>
                        <td>{formatDate(o.created_at as unknown as string)}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div> : <div>No orders found</div>}
    </>
}