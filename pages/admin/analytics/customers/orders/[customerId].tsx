import {ReactElement, useEffect, useState} from 'react'
import {useRouter} from 'next/router'
import {Order} from "@medusajs/medusa";
import {useLazyGetOrdersByCustomerIdQuery} from "../../../../../store/apiSlice";
import OrderList from "../../../../../components/order-list";
import AdminLayout from "../../../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../../../_app";
import Head from "next/head";


const Page: NextPageWithLayout = () => {
    const router = useRouter()
    const {customerId} = router.query
    const [getOrdersByCustomerId] = useLazyGetOrdersByCustomerIdQuery()
    const [orders, setOrders] = useState<Order[]>();

    useEffect(() => {
        if (customerId) {
            const load = async () => {
                const result = await getOrdersByCustomerId(customerId as string)
                setOrders(result.data?.items)
            }
            load()
        }
    }, [customerId, getOrdersByCustomerId])
    if (!orders || orders.length === 0) return <></>;
    return <>
        <Head>
            <title>Orders for Customer</title>
        </Head>
        <OrderList orders={orders}/></>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Customer Orders"}>
            {page}
        </AdminLayout>
    )
}