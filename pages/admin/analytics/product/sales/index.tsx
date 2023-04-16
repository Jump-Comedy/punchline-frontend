import {useLazyGetProductSalesSummaryQuery} from "../../../../../store/apiSlice";
import {formatAmount} from "../../../../../utils/price";
import {toShowtime} from "../../../../../utils/date";
import {PaginationInput, usePagination} from "../../../../../hooks/pagination";
import {ReactElement, useState} from "react";
import ReactPaginate from "react-paginate";
import AdminLayout from "../../../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../../../_app";
import Head from "next/head";
import {OrderTabs} from "../../../../../components/order-tabs";

const Page: NextPageWithLayout = () => {

    const [getSalesSummary] = useLazyGetProductSalesSummaryQuery()
    const [records, setRecords] = useState<any[]>([])


    const loadItems = async (input: PaginationInput) => {
        const data = (await getSalesSummary(input)).data
        setRecords(data?.items!)
        initialize(data?.count as number)
    }

    const {pageCount, initialize, handlePageChange} = usePagination({loadItems})

    return <>
        <Head>
            <title>Sales Summary</title>
        </Head>
        <OrderTabs activeId={"sales-summary"}/>
        {records && records.length !== 0  ? <div className="overflow-x-auto">
        <table className="table w-full">
            <thead>
            <tr>
                <th>Event</th>
                <th>Tickets Sold</th>
                <th>Sales</th>
            </tr>
            </thead>
            <tbody>
            {records.map((item: any) => <tr key={item.id}>
                <td>
                    <div className={"break-all"}>{item.product_title}</div>
                    <div className={"badge badge-ghost"}>{toShowtime(item.variant_title)}</div>
                </td>
                <td>{item.variants_quantity_sold}</td>
                <td>{formatAmount(item.currency_code, item.revenue)}</td>
            </tr>)}
            </tbody>
        </table>
        <ReactPaginate
            onPageChange={handlePageChange}
            pageRangeDisplayed={5}
            pageCount={pageCount}
        />
        </div> : <div className={"mt-2"}>No orders found.</div>}</>
}
export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Sales Summary"}>
            {page}
        </AdminLayout>
    )
}