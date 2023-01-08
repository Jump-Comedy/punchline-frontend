import AdminLayout from "../../../../components/layout/admin-layout";
import {useLazyGetOrdersQuery} from "../../../../store/apiSlice";
import OrderList from "../../../../components/order-list";
import ReactPaginate from "react-paginate";
import {useEffect, useState} from "react";
import {Order} from "@medusajs/medusa";
import {defaultPaginationCallInput, PaginatedList} from "../../../../models/models";

export default function OrderSummary() {
    const [pageCount, setPageCount] = useState(0)
    const [totalItemCount, setTotalItemCount] = useState(0)
    const itemsPerPage = 10
    const [getOrders]  = useLazyGetOrdersQuery()
    const [orders, setOrders] = useState<Order[]>()

    useEffect(() => {
        loadItems()
    }, [getOrders])

    const loadItems = async (offset = 0) => {
        const params = {...defaultPaginationCallInput, offset}
        const result = await getOrders(params)
        setOrders(result.data?.items)
        setPageCount(Math.ceil(result.data?.count as number / itemsPerPage))
        setTotalItemCount(result?.data?.count as number)
    }

    const handlePageClick = (event: {selected: number}) => {
        const newOffset = (event.selected * itemsPerPage) % totalItemCount
        loadItems(newOffset)
    };

    if (!pageCount || !orders || orders.length === 0) return <></>
    return <AdminLayout>
        <ReactPaginate
            breakLabel="..."
            nextLabel="next >"
            onPageChange={handlePageClick}
            pageRangeDisplayed={5}
            pageCount={pageCount}
            previousLabel="< previous"
        />
        <OrderList orders={orders}/></AdminLayout>
}