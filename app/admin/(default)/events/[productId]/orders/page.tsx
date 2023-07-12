"use client";
import * as React from "react";
import {useEffect, useState} from "react";
import {
    useGetProductQuery,
    useLazyEncryptStringQuery,
    useLazyGetOrdersByProductIdQuery
} from "../../../../../../store/apiSlice";
import {Order} from "@medusajs/medusa";
import {formatDate} from "../../../../../../utils/date";
import {getVariantShowtimeOnly} from "../../../../../../components/variant-info";
import Link from "next/link";
import Head from "next/head";
import CustomerBasicInfo from "../../../../../../components/customer-basic-info";
import TableActionHeader from "../../../../../../components/tables/table-action-header";
import TableWrapper from "../../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../../components/tables/table-column";
import TableLink from "../../../../../../components/tables/table-link";
import {TextInput} from "../../../../../../components/forms/text-input";
import {Form, Formik} from "formik";
import {EventTabs} from "../../../../../../components/event-tabs";
import {PageName} from "../../../../../../components/page-name";


const itemsInfo = (order: Order) => {
    const result = order.items.map(i => <div key={i.id}>{getVariantShowtimeOnly(i.variant)} <span className={"badge"}>{i.quantity}</span></div>)
    return <>{result}</>
}
export default function Page({params}: any) {

    const [getOrdersByProductId] = useLazyGetOrdersByProductIdQuery()
    const [orders, setOrders] = useState<Order[]>([])
    const [encryptString] = useLazyEncryptStringQuery()
    const [encryptedProductId, setEncryptedProductId] = useState("")
    const {data: product} = useGetProductQuery(params.productId)


    useEffect(() => {
        const load = async () => {
            const orders = (await getOrdersByProductId(params.productId)).data
            setOrders(orders as Order[])

            const result = (await encryptString(params.productId)).data?.value
            setEncryptedProductId(result as string)

        }

        load()
    }, [getOrdersByProductId])

    if (!encryptedProductId || !product) return <div>Loading...</div>
    return <>
        <Head>
            <title>Event Orders</title>
        </Head>
        <EventTabs activeId={"orders"} product={product}/>

        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li>Event Orders</li>
            </ul>
        </div>
        <PageName title={"Event Orders"}/>

        Public Sales Link:
        <Formik initialValues={{
            url: `${window.location.protocol}//${window.location.hostname}/store/product/${encodeURIComponent(encryptedProductId)}/sales-summary`
        }} onSubmit={() => {}}><Form>
            <TextInput name={"url"} onClick={(e: any) => e.target.select()}/>
        </Form></Formik>

        <TableActionHeader title={"Orders"} description={"Orders for a single event"}/>
        {orders && orders.length !== 0 ? <TableWrapper>
            <thead className="bg-gray-50">
                <tr>
                    <TableColumn heading={true}>Order ID</TableColumn>
                    <TableColumn heading={true}>Customer</TableColumn>
                    <TableColumn heading={true}>Showtime/Qty</TableColumn>
                    <TableColumn heading={true}>Order Date</TableColumn>
                </tr>
                </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
                {orders.map(o => (
                    <tr key={o.id}>
                        <TableColumn><TableLink href={`/admin/analytics/orders/${o.id}`}>{o.display_id}</TableLink></TableColumn>
                        <TableColumn>
                            <TableLink href={`/admin/analytics/customers/orders/cus_01H01TC677TKC7GENHDCJB2F35`}>
                                <CustomerBasicInfo customer={o.customer}/>
                            </TableLink>
                        </TableColumn>
                        <TableColumn>{itemsInfo(o)}</TableColumn>
                        <TableColumn>{formatDate(o.created_at as unknown as string)}</TableColumn>
                    </tr>
                ))}
                </tbody>
        </TableWrapper> : <div>No orders found</div>}
    </>
}