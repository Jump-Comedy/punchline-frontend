"use client";
import {useState} from 'react'
import {Order} from "@medusajs/medusa";
import {
    useLazyGetCustomerOrdersQuery,
} from "../../../../store/apiSlice";
import {useStoreUser} from "../../../../hooks/store-user";
import {PaginationInput, usePagination} from "../../../../hooks/pagination";
import ReactPaginate from "react-paginate";
import {formatDate} from "../../../../utils/date";
import {formatAmount} from "../../../../utils/price";
import Link from "next/link";
import LinkButton from "../../../../components/forms/link-button";

export default function Page() {

    const {customer} = useStoreUser()
    const [getOrdersByCustomerId, result] = useLazyGetCustomerOrdersQuery()
    const [orders, setOrders] = useState<Partial<Order>[]>();

    const loadItems = async (input: PaginationInput) => {
        if (!customer) return;
        const result = await getOrdersByCustomerId( {input} )
        setOrders(result.data?.items)
        initialize(result.data?.count as number)
    }

    const {pageCount, initialize, handlePageChange} = usePagination({loadItems, dependencies: [customer]})

    if (!orders || result.isLoading) return <></>

    return <>
        {!result.isLoading && orders.length === 0 && <p>No orders yet.</p>}
        {!result.isLoading && orders.length !== 0 && <>
        <div className="overflow-x-auto">
            <table className="table w-full">
                <thead>
                <tr>
                    <th>Order</th>
                    <th>Date Ordered</th>
                    <th>Total</th>
                    <th>Request Refund</th>
                </tr>
                </thead>
                <tbody>
                {orders.map((item: any) => <tr key={item.id}>
                    <td><Link className={"btn btn-link"} href={`/store/account/orders/${item.id}`}>{item.display_id}</Link></td>
                    <td>{formatDate(item.created_at)}</td>
                    <td>{formatAmount(item.currency_code, item.total)}</td>
                    <td><LinkButton href={`/store/account/orders/${item.id}/refund`}>Request Refund</LinkButton></td>
                </tr>)}
                </tbody>
            </table>
    </div>
        <br/>
    <div>
        <ReactPaginate
            onPageChange={handlePageChange}
            pageRangeDisplayed={5}
            pageCount={pageCount}
        />
    </div>
    </>}
    </>
}