import TableWrapper from "./tables/table-wrapper";
import TableColumn from "./tables/table-column";
import CustomerBasicInfo from "./customer-basic-info";
import RatingStars from "./rating-stars";
import {getVariantShowtimeOnly} from "./variant-info";
import * as React from "react";
import {Review} from "../models/models";

type ReviewListProps = {
    reviews: Review[]
    showDetailShowInfo?: boolean
}
export default function ReviewList({reviews, showDetailShowInfo}: ReviewListProps) {


    return <>
        {reviews && reviews.length !== 0 ? <TableWrapper>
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
            {reviews.map(r => <tr key={r.id}>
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
                    {showDetailShowInfo ? <div>
                        <div>{r.variant.product.title}</div>
                        <div className={"text-xs text-gray-500"}>{getVariantShowtimeOnly(r.variant)}</div>
                    </div> : getVariantShowtimeOnly(r.variant)}
                </TableColumn>
            </tr>)}
            </tbody>
        </TableWrapper> : <div>No reviews found.</div>}
    </>
}