"use client"
import {useGetReviewsQuery} from "../../../../../../store/apiSlice";
import TableWrapper from "../../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../../components/tables/table-column";
import CustomerBasicInfo from "../../../../../../components/customer-basic-info";
import {getVariantShowtimeOnly} from "../../../../../../components/variant-info";
import Head from "next/head";
import Link from "next/link";
import {PageName} from "../../../../../../components/page-name";
import {EventTabs} from "../../../../../../components/event-tabs";
import * as React from "react";

export default function Page({params}: any) {

    const {data: reviews} = useGetReviewsQuery(params)

    return <>
        <Head>
            <title>Event Reviews</title>
        </Head>

        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li>Event Reviews</li>
            </ul>
        </div>
        <PageName title={"Reviews"}/>
        <EventTabs activeId={"reviews"} productId={params.productId}/>
        {reviews && reviews.items && reviews.items.length !== 0 ? <TableWrapper>
            <thead className="bg-gray-50">
                <TableColumn heading={true}>
                    Customer
                </TableColumn>
                <TableColumn heading={true}>
                    Rating
                </TableColumn>
                <TableColumn heading={true}>
                    Comment
                </TableColumn>
                <TableColumn heading={true}>
                    Show
                </TableColumn>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
            {reviews.items.map(r => <tr key={r.id}>
                    <TableColumn>
                        <CustomerBasicInfo customer={r.customer}/>
                    </TableColumn>
                    <TableColumn>
                        {r.rating}
                    </TableColumn>
                    <TableColumn>
                        {r.note}
                    </TableColumn>
                    <TableColumn>
                        {r.note}
                    </TableColumn>
                    <TableColumn>
                        {getVariantShowtimeOnly(r.variant)}
                    </TableColumn>
                </tr>)}
            </tbody>
        </TableWrapper> : <div>No reviews found.</div>}
    </>



}