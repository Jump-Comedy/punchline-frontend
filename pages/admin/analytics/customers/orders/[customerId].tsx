import {ReactElement, useState} from 'react'
import {Order} from "@medusajs/medusa";
import {useLazyGetOrdersByCustomerIdQuery} from "../../../../../store/apiSlice";
import OrderList from "../../../../../components/order-list";
import AdminLayout from "../../../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../../../_app";
import Head from "next/head";
import {PaginationInput, usePagination} from "../../../../../hooks/pagination";
import {useSearchParams} from "next/navigation";


const Page: NextPageWithLayout = () => {
    const searchParams = useSearchParams()
    const customerId = searchParams.get("customerId")
    const [getOrdersByCustomerId] = useLazyGetOrdersByCustomerIdQuery()
    const [orders, setOrders] = useState<Order[]>();

    const loadItems = async (input: PaginationInput) => {
        if (!customerId) return;
        const result = await getOrdersByCustomerId( {input, customerId: customerId as string} )
        setOrders(result.data?.items)
        initialize(result.data?.count as number)
    }
    const {pageCount, initialize, handlePageChange} = usePagination({loadItems, dependencies: [customerId]})

    if (!pageCount || !orders || orders.length === 0) return <></>
    return <>
        <Head>
            <title>Orders for Customer</title>
        </Head>
        <OrderList orders={orders}/>
    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Customer Orders"}>
            {page}
        </AdminLayout>
    )
}