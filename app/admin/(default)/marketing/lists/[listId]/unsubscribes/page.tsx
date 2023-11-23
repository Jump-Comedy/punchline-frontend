"use client"
import {PageNameNew} from "../../../../../../../components/page-name-new";
import BasicStat from "../../../../../../../components/basic-stat";
import {MarketingTabs} from "../../../../../../../components/mailing-list-tabs";
import * as React from "react";
import {useGetUnsubscribeStatsQuery} from "../../../../../../../store/apiSlice";

export default function Page({params}:any) {

    const {data: stats} = useGetUnsubscribeStatsQuery(params.listId)

    if (!stats) return <div>Loading...</div>
    return <>
        <MarketingTabs activeId={"lists"}/>
        <PageNameNew title={"Unsubscribes"}/>
        <div className={"flex flex-wrap gap-4"}>
            <BasicStat headline={"Total"} metric={stats.total} detail={"All-time"}/>
            <BasicStat headline={"Last Week"} metric={stats.inLastWeek} detail={"Last 7 days"}/>
            <BasicStat headline={"Last Month"} metric={stats.inLastMonth} detail={"Last 30 days"}/>
        </div>
    </>


}