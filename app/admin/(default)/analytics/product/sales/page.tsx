"use client";
import {useLazyGetProductSalesSummaryQuery} from "../../../../../../store/apiSlice";
import {PaginationInput, usePagination} from "../../../../../../hooks/pagination";
import {useState} from "react";
import ReactPaginate from "react-paginate";
import Head from "next/head";
import {OrderTabs} from "../../../../../../components/order-tabs";
import TableActionHeader from "../../../../../../components/tables/table-action-header";
import SalesSummary from "../../../../../../components/sales-summary";
import {useSelector} from "react-redux";
import {selectAccount} from "../../../../../../store/account-slice";

export default function Page() {
    const account = useSelector(selectAccount)
    const [getSalesSummary, getSalesSummaryStatus] = useLazyGetProductSalesSummaryQuery()
    const [records, setRecords] = useState<any[]>([])


    const loadItems = async (input: PaginationInput) => {
        if (!account) return
        const data = (await getSalesSummary({...input, accountId: account?.id as string})).data
        setRecords(data?.items!)
        initialize(data?.count as number)
    }

    const {pageCount, initialize, handlePageChange} = usePagination({loadItems, dependencies: [account]})
    if (getSalesSummaryStatus.isLoading) return <div>Loading...</div>
    return <>
        <Head>
            <title>Sales Summary</title>
        </Head>
        <TableActionHeader title={"Sales Summary"} description={"Tickets sold and revenue for each event."}/>
        <OrderTabs activeId={"sales-summary"}/>
        {records && records.length !== 0  ? <>
            <SalesSummary condensed={true} items={records}/>
        </> : <div className={"mt-2"}>No orders found.</div>}
        <ReactPaginate
            onPageChange={handlePageChange}
            pageRangeDisplayed={5}
            pageCount={pageCount}
        />

    </>
}