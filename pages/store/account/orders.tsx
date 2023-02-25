import {ReactElement, useState} from 'react'
import {Order} from "@medusajs/medusa";
import {useLazyGetOrdersByCustomerIdQuery} from "../../../store/apiSlice";
import {useStoreUser} from "../../../hooks/store-user";
import {NextPageWithLayout} from "../../_app";
import StoreLayout from "../../../components/layout/store-layout";
import {PaginationInput, usePagination} from "../../../hooks/pagination";
import ReactPaginate from "react-paginate";
import {formatDate} from "../../../utils/date";
import {formatAmount} from "../../../utils/price";
import Link from "next/link";

const Page: NextPageWithLayout = () => {

    const {customer} = useStoreUser()
    const [getOrdersByCustomerId, result] = useLazyGetOrdersByCustomerIdQuery()
    const [orders, setOrders] = useState<Partial<Order>[]>();

    const loadItems = async (input: PaginationInput) => {
        if (!customer) return;
        const result = await getOrdersByCustomerId( {input, customerId: customer?.id as string} )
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
                </tr>
                </thead>
                <tbody>
                {orders.map((item: any) => <tr key={item.id}>
                    <td><Link className={"btn btn-link"} href={`/store/account/orders/${item.id}`}>{item.display_id}</Link></td>
                    <td>{formatDate(item.created_at)}</td>
                    <td>{formatAmount(item.currency_code, item.total)}</td>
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

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return <StoreLayout><div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:gap-x-8">{page}</div></StoreLayout>
}