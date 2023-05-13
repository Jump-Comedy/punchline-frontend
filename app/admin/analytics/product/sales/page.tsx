"use client";
import {useLazyGetProductSalesSummaryQuery} from "../../../../../store/apiSlice";
import {formatAmount} from "../../../../../utils/price";
import {toShowtime} from "../../../../../utils/date";
import {PaginationInput, usePagination} from "../../../../../hooks/pagination";
import {useState} from "react";
import ReactPaginate from "react-paginate";
import Head from "next/head";
import {OrderTabs} from "../../../../../components/order-tabs";
import {PageName} from "../../../../../components/page-name";
import ProductSalesSummaryTable from "../../../../../components/product-sales-summary-table";
import TableActionHeader from "../../../../../components/tables/table-action-header";

export default function Page() {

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
        <TableActionHeader title={"Sales Summary"} description={"Tickets sold and revenue for each event."}/>
        <OrderTabs activeId={"sales-summary"}/>
        {records && records.length !== 0  ? <div className="overflow-x-auto">
         <ProductSalesSummaryTable items={records}/>
        <ReactPaginate
            onPageChange={handlePageChange}
            pageRangeDisplayed={5}
            pageCount={pageCount}
        />
        </div> : <div className={"mt-2"}>No orders found.</div>}</>
}