"use client";
import {useEffect, useState} from 'react'
import {Order} from "@medusajs/medusa";
import Head from "next/head";
import {ViewOrder} from "../../../../../components/view-order";
import {useLazyGetOrderDetailQuery} from "../../../../../store/apiSlice";


export default function Page({params}: any) {

    const [getOrder] = useLazyGetOrderDetailQuery()
    const [order, setOrder] = useState<Order | undefined>();

    useEffect(() => {
        if (params.orderId) {
            const load = async () => {
                const result = await getOrder(params.orderId)
                setOrder(result.data)
            }
            load()
        }
    }, [params.orderId, getOrder])
    if (order === undefined) return <></>;
    return <>
        <Head>
            <title>Order #{order.id}</title>
        </Head>
        <ViewOrder order={order}/>
    </>
}