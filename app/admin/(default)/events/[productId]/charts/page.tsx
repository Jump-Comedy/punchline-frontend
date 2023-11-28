"use client"
import {EventTabs} from "../../../../../../components/event-tabs";
import Link from "next/link";
import * as React from "react";
import {useGetProductQuery} from "../../../../../../store/apiSlice";
import {PageName} from "../../../../../../components/page-name";
import BarChart from "../../../../../../components/charts/bar-chart";
import ReportSelectionOptions from "../../../../../../components/date-range-picker";
import {useSelector} from "react-redux";
import {selectAccount} from "../../../../../../store/account-slice";
import {
    useGetOrderCountMutation,
    useGetRevenueAnalyticsMutation,
    useGetTicketsSoldCountMutation
} from "../../../../../../store/reportingSlice";
import {useState} from "react";

export default function Page({params}: any) {
    const {data: product} = useGetProductQuery(params.productId)
    const account = useSelector(selectAccount)
    const [getRevenueAnalytics] = useGetRevenueAnalyticsMutation()
    const [getOrderCount] = useGetOrderCountMutation()
    const [getTicketsSoldCount] = useGetTicketsSoldCountMutation()
    const [revenueData, setRevenueData] = useState([])
    const [orderTotalData, setOrderTotalData] = useState([])
    const [ticketsSoldData, setTicketsSoldData] = useState([])


    if (!product || !account) return <div>Loading...</div>
    return <>
        <EventTabs activeId={"charts"} product={product}/>
        <div className="text-sm breadcrumbs mb-2">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li>View Charts</li>
            </ul>
        </div>
        <PageName title={`Sales & Order Charts: ${product.title}`}/>

        <div className={"flex gap-6 flex-wrap-reverse place-content-center"}>
            <div className={"w-full flex flex-col"}>
                <BarChart title={"Sales Revenue"} data={revenueData}/>
                <BarChart title={"Order Volume"} data={orderTotalData}/>
                <BarChart title={"Tickets Sold"} data={ticketsSoldData}/>
            </div>
            <div>
                <ReportSelectionOptions onChange={async (values) => {
                    setRevenueData(await getRevenueAnalytics({...values, productId: product.id, accountId: account.id}).unwrap())
                    setOrderTotalData(await getOrderCount({...values, productId: product.id, accountId: account.id}).unwrap())
                    setTicketsSoldData(await getTicketsSoldCount({...values, productId: product.id, accountId: account.id}).unwrap())
                }}/>
            </div>
        </div>
    </>
}