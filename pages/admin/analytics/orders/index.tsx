import AdminLayout from "../../../../components/layout/admin-layout";
import {useLazyGetOrdersQuery} from "../../../../store/apiSlice";
import OrderList from "../../../../components/order-list";
import ReactPaginate from "react-paginate";
import {ReactElement, useEffect, useState} from "react";
import {Order} from "@medusajs/medusa";
import {defaultPaginationInput, PaginationInput, usePagination} from "../../../../hooks/pagination";
import AdminLayout2 from "../../../../components/layout/admin-layout2";
import {NextPageWithLayout} from "../../../_app";

const Page: NextPageWithLayout = () => {
    const [getOrders]  = useLazyGetOrdersQuery()
    const [orders, setOrders] = useState<Order[]>()

    const loadItems = async (input: PaginationInput) => {
        const data = (await getOrders(input)).data
        setOrders(data?.items)
        initialize(data?.count as number)
    }

    const {pageCount, initialize, handlePageChange} = usePagination({loadItems})

    useEffect(() => {
        loadItems(defaultPaginationInput)
    }, [getOrders])


    if (!pageCount || !orders || orders.length === 0) return <></>
    return <>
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
        <AdminLayout2 pageName={"Orders"}>
            {page}
        </AdminLayout2>
    )
}