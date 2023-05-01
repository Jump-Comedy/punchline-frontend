import {NextPageWithLayout} from "../../../_app";
import {useSearchParams} from "next/navigation";
import * as React from "react";
import {ReactElement, useEffect, useState} from "react";
import AdminLayout from "../../../../components/layout/admin-layout";
import {useLazyGetOrdersByProductIdQuery} from "../../../../store/apiSlice";
import {Order} from "@medusajs/medusa";
import {formatDate} from "../../../../utils/date";
import {getVariantDisplayTitle} from "../../../../components/variant-info";
import Link from "next/link";
import Head from "next/head";

const customerInfo = (order: Order) => {
    if ( (order.customer.first_name || order.customer.last_name) && order.customer?.email) {
        return <><div>{order.customer.first_name} {order.customer.last_name}</div><div className={"badge badge-ghost"}>{order.customer.email}</div></>
    } else if (order.email) {
        return <div className={"badge badge-ghost"}>{order.email}</div>
    } else {
        return <>No customer found</>
    }
}

const itemsInfo = (order: Order) => {
    const result = order.items.map(i => <div key={i.id}>{getVariantDisplayTitle(i.variant, false)} <span className={"badge"}>{i.quantity}</span></div>)
    return <>{result}</>
}
const Page: NextPageWithLayout = () => {

    const [getOrdersByProductId] = useLazyGetOrdersByProductIdQuery()
    const searchParams = useSearchParams()
    const productId = searchParams.get("productId")
    const [orders, setOrders] = useState<Order[]>([])

    useEffect(() => {
        if (!productId) return;

        const load = async () => {
            const orders = (await getOrdersByProductId(productId as string)).data
            setOrders(orders as Order[])
        }
        load()
    }, [productId, getOrdersByProductId])

    return <>
        <Head>
            <title>Event Orders</title>
        </Head>
        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li>Event Orders</li>
            </ul>
        </div>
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
                        <td>{customerInfo(o)}</td>
                        <td>{itemsInfo(o)}</td>
                        <td>{formatDate(o.created_at as unknown as string)}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div> : <div>No orders found</div>}
    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"View Orders"}>
            {page}
        </AdminLayout>
    )
}
