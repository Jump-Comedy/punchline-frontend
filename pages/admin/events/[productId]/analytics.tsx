import {NextPageWithLayout} from "../../../_app";
import {ReactElement, useEffect, useState} from "react";
import AdminLayout from "../../../../components/layout/admin-layout";
import * as React from "react";
import {useLazyGetProductReferrersQuery} from "../../../../store/apiSlice";
import {useRouter} from "next/router";
import {GoogleAnalyticsTable} from "../../../../components/google-analytics-table";
import Link from "next/link";
import Head from "next/head";
import {ROLE_ADMIN, useAdminUser} from "../../../../hooks/admin-user";

export const gtmVirtualPageView = (rest: any) => {
    // @ts-ignore
    console.log("before....", window.dataLayer)
    // @ts-ignore
    window.dataLayer?.push({
        event: "ZararEventSecondary",
        ...rest,
    });
    console.log("after....")
};

const Page: NextPageWithLayout = () => {
    const [getProductReferrers] = useLazyGetProductReferrersQuery()
    const router = useRouter()
    const {productId} = router.query
    const [data, setData] = useState()
    const {hasRole} = useAdminUser()

    useEffect(() => {
        if (!productId) return
        const load = async () => {
            const data = (await getProductReferrers(productId as string)).data
            setData(data)
        }
        load()
    }, [productId])
    const me = () => {
        gtmVirtualPageView({zararParam: {abc: 'def',  def: 'ghi'}})
    }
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
        {hasRole(ROLE_ADMIN) && <button className={"btn"} onClick={me}>test button</button>}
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
