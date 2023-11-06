"use client"
import {useGetProductQuery, useGetReviewsQuery} from "../../../../../../store/apiSlice";
import Head from "next/head";
import Link from "next/link";
import {PageName} from "../../../../../../components/page-name";
import {EventTabs} from "../../../../../../components/event-tabs";
import * as React from "react";
import ReviewList from "../../../../../../components/review-list";

export default function Page({params}: any) {

    const {data: reviews} = useGetReviewsQuery(params.productId)
    const {data: product} = useGetProductQuery(params.productId)

    if (!product) return <div>Loading...</div>
    return <>
        <Head>
            <title>Event Reviews</title>
        </Head>
        <EventTabs activeId={"reviews"} product={product}/>

        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                {product && <li>Reviews for {product.title}</li>}
            </ul>
        </div>
        <PageName title={"Reviews"}/>
        {reviews && reviews.items && <ReviewList reviews={reviews.items}/>}
    </>



}