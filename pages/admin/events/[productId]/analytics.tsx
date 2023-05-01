import {NextPageWithLayout} from "../../../_app";
import * as React from "react";
import {ReactElement, useEffect, useState} from "react";
import AdminLayout from "../../../../components/layout/admin-layout";
import {useLazyGetProductReferrersQuery} from "../../../../store/apiSlice";
import {useSearchParams} from "next/navigation";
import {GoogleAnalyticsTable} from "../../../../components/google-analytics-table";
import Link from "next/link";
import Head from "next/head";

const Page: NextPageWithLayout = () => {
    const [getProductReferrers] = useLazyGetProductReferrersQuery()
    const searchParams = useSearchParams()
    const productId = searchParams.get("productId")
    const [data, setData] = useState()

    useEffect(() => {
        if (!productId) return
        const load = async () => {
            const data = (await getProductReferrers(productId as string)).data
            setData(data)
        }
        load()
    }, [productId])
    if (!data) return <div>Loading...</div>
    return <>
        <Head>
            <title>Event Analytics</title>
        </Head>
        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li>Analytics</li>
            </ul>
        </div>
        <div className={"bg-gray-100 p-3 mb-6"}>Information on this page is updated approximately daily.</div>
        <h2 className={"text-2xl pb-8"}>Traffic Sources for Event Page (Last 30 days)</h2>
        <GoogleAnalyticsTable data={data}/>
    </>

}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Event Analytics"}>
            {page}
        </AdminLayout>
    )
}
