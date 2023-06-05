"use client"
import {useEffect, useState} from 'react'
import {useLazyGetOrderDetailQuery} from "../../../../../../store/apiSlice";
import {Order} from "@medusajs/medusa";
import Head from "next/head";
import {ViewOrder} from "../../../../../../components/view-order";
import Link from 'next/link';
import {isOrder} from "../../../../../../guards/isOrder";
import {PageName} from "../../../../../../components/page-name";


export default function Page({params}: any) {

    const [getOrder] = useLazyGetOrderDetailQuery()
    const [order, setOrder] = useState<Order | undefined>();
    const [isRefundable, setIsRefundable] = useState(false)

    useEffect(() => {
        const load = async () => {
            const orderByCardIdResult = await getOrder(params.orderId)
            if (isOrder(orderByCardIdResult.data)) {
                setOrder(orderByCardIdResult.data)
                setIsRefundable(
                    !orderByCardIdResult.data.items.some(i => i.fulfilled_quantity === null)
                )
            }
        }
        load()
    }, [getOrder, params.orderId])
    if (order === undefined) return <></>;
    return <>
        <Head>
            <title>Order #{order.id}</title>
        </Head>
        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/analytics/orders"}>Orders</Link></li>
                <li>Order #{order.display_id} Details</li>
            </ul>
        </div>
        <PageName title={"Order Details"}/>
        {isRefundable && <Link className={"mb-10 mt-10 btn btn-accent"} href={`/admin/analytics/orders/${order.id}/refund`}>Start Refund</Link>}
        <ViewOrder order={order}/>
    </>
}