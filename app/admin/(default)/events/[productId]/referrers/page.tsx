"use client";
import * as React from "react";
import {useEffect, useState} from "react";
import {useGetProductQuery, useLazyGetProductReferrersQuery} from "../../../../../../store/apiSlice";
import {GoogleAnalyticsTable} from "../../../../../../components/google-analytics-table";
import Link from "next/link";
import Head from "next/head";
import {PageName} from "../../../../../../components/page-name";
import {EventTabs} from "../../../../../../components/event-tabs";

export default function Page({params}: any) {
    const [getProductReferrers] = useLazyGetProductReferrersQuery()
    const [data, setData] = useState()
    const {data: product} = useGetProductQuery(params.productId)


    useEffect(() => {
        const load = async () => {
            const data = (await getProductReferrers(params.productId)).data
            setData(data)
        }
        load()
    }, [getProductReferrers, params.productId])
    if (!data || !product) return <div>Loading...</div>
    return <>
        <Head>
            <title>Event Analytics</title>
        </Head>
        <EventTabs activeId={"analytics"} product={product}/>
        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li>Analytics</li>
            </ul>
        </div>
        <PageName title={"Event Analytics"}/>

        <div className={"bg-gray-100 p-3 mb-6"}>Information on this page is updated approximately daily.</div>
        <h2 className={"text-2xl pb-8"}>Traffic Sources for Event Page (Last 30 days)</h2>
        <GoogleAnalyticsTable data={data}/>
    </>

}
