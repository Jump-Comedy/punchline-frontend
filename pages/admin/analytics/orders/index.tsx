import {useLazyGetOrdersForLoggedInAdminUserQuery } from "../../../../store/apiSlice";
import OrderList from "../../../../components/order-list";
import ReactPaginate from "react-paginate";
import {ReactElement, useCallback, useEffect, useState} from "react";
import {Order} from "@medusajs/medusa";
import {defaultPaginationInput, PaginationInput, usePagination} from "../../../../hooks/pagination";
import AdminLayout from "../../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../../_app";
import Head from "next/head";
import {OrderTabs} from "../../../../components/order-tabs";

const Page: NextPageWithLayout = () => {
    const [getOrders]  = useLazyGetOrdersForLoggedInAdminUserQuery()
    const [orders, setOrders] = useState<Order[]>()

    const loadItems = useCallback(async (input: PaginationInput) => {
        const data = (await getOrders(input)).data
        setOrders(data?.items)
        initialize(data?.count as number)
    }, [getOrders])

    const {pageCount, initialize, handlePageChange} = usePagination({loadItems})

    useEffect(() => {
        loadItems(defaultPaginationInput)
    }, [getOrders, loadItems])

    return <>
        <Head>
            <title>Order List</title>
        </Head>
        <OrderTabs activeId={"orders"}/>
        <OrderList orders={orders}/>
        <ReactPaginate
            onPageChange={handlePageChange}
            pageRangeDisplayed={5}
            pageCount={pageCount}
        />
    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Orders"}>
            {page}
        </AdminLayout>
    )
}