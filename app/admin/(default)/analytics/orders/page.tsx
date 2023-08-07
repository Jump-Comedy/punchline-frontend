"use client";
import {useLazyGetOrdersForLoggedInAdminUserQuery} from "../../../../../store/apiSlice";
import OrderList from "../../../../../components/order-list";
import ReactPaginate from "react-paginate";
import {useCallback, useEffect, useState} from "react";
import {Order} from "@medusajs/medusa";
import {defaultPaginationInput, PaginationInput, usePagination} from "../../../../../hooks/pagination";
import Head from "next/head";
import {OrderTabs} from "../../../../../components/order-tabs";
import TableActionHeader from "../../../../../components/tables/table-action-header";
import {useSelector} from "react-redux";
import {selectAccount} from "../../../../../store/account-slice";

export default function Page(){
    const [getOrders]  = useLazyGetOrdersForLoggedInAdminUserQuery()
    const [orders, setOrders] = useState<Order[]>()
    const account = useSelector(selectAccount)

    const loadItems = useCallback(async (input: PaginationInput) => {
        if (!account) return
        const data = (await getOrders({...input, accountId: account ? account.id : 'abc'})).data
        setOrders(data?.items)
        initialize(data?.count as number)
    }, [getOrders, account])

    const {pageCount, initialize, handlePageChange} = usePagination({loadItems})

    useEffect(() => {
        if (!account) return
        loadItems(defaultPaginationInput)
    }, [getOrders, loadItems, account])

    return <>
        <Head>
            <title>Order List</title>
        </Head>
        <TableActionHeader title={"Orders"} description={"Orders placed for events you manage."}/>
        <OrderTabs activeId={"orders"}/>
        <OrderList orders={orders}/>
        <ReactPaginate
            onPageChange={handlePageChange}
            pageRangeDisplayed={5}
            pageCount={pageCount}
        />
    </>
}