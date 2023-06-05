"use client"
import {useGetProductQuery, useGetReviewsQuery, useLazyGetProductQuery} from "../../../../../../store/apiSlice";
import TableWrapper from "../../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../../components/tables/table-column";
import CustomerBasicInfo from "../../../../../../components/customer-basic-info";
import {getVariantShowtimeOnly} from "../../../../../../components/variant-info";
import Head from "next/head";
import Link from "next/link";
import {PageName} from "../../../../../../components/page-name";
import {EventTabs} from "../../../../../../components/event-tabs";
import * as React from "react";
import RatingStars from "../../../../../../components/rating-stars";

export default function Page({params}: any) {

    const {data: reviews} = useGetReviewsQuery(params)
    const {data: product} = useGetProductQuery(params.productId)

    return <>
        <Head>
            <title>Event Reviews</title>
        </Head>
        <EventTabs activeId={"reviews"} productId={params.productId}/>

        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                {product && <li>Reviews for {product.title}</li>}
            </ul>
        </div>
        <PageName title={"Reviews"}/>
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
                        <RatingStars rating={r.rating}/>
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