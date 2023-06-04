"use client"
import Head from "next/head";
import * as React from "react";
import {Review} from "../../../../models/models";
import {PageName} from "../../../../components/page-name";
import {useGetCustomerReviewsQuery, useGetReviewsQuery} from "../../../../store/apiSlice";
import TableColumn from "../../../../components/tables/table-column";
import RatingStars from "../../../../components/rating-stars";
import TableWrapper from "../../../../components/tables/table-wrapper";

export default function Page() {

    const {data: reviews} = useGetCustomerReviewsQuery()

    return <>
        <Head>
            <title>Event Reviews</title>
        </Head>
        <PageName title={"Submitted Reviews"}/>
        {reviews && reviews.items && reviews.items.length !== 0 ? <TableWrapper>
            <thead className="bg-gray-50">
            <TableColumn heading={true}>
                Show
            </TableColumn>
            <TableColumn heading={true}>
                Rating
            </TableColumn>
            <TableColumn heading={true}>
                Comment
            </TableColumn>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
            {reviews.items.map( (r: Review) => <tr key={r.id}>
                <TableColumn>
                    {r.variant.product.title}
                </TableColumn>
                <TableColumn>
                    <RatingStars rating={r.rating}/>
                </TableColumn>
                <TableColumn>
                    {r.note}
                </TableColumn>
            </tr>)}
            </tbody>
        </TableWrapper> : <div>No reviews found.</div>}
    </>



}