"use client";
import {useGetReviewsByUserNewQuery} from "../store/apiSlice";
import {RatingBreakdown, Review} from "../models/models";
import RatingStars from "./rating-stars";
import {useState} from "react";

type ReviewLineProps = {
    ratingBreakdown: RatingBreakdown
    type: number
    numberOfRatings: number
    onSelect: (type: number) => void
}
const RatingBreakdownDisplay = ({ratingBreakdown, type, numberOfRatings, onSelect}: ReviewLineProps) => {

    // do some logic here
    let message = ""
    let ratingPercentage : number = 0
    if (type === 5) {
        message = "5 Star"
        ratingPercentage = (ratingBreakdown.fiveStar / numberOfRatings) * 100
    } else if (type === 4) {
        message = "4 Star"
        ratingPercentage = (ratingBreakdown.fourStar / numberOfRatings) * 100
    } else if (type === 3) {
        message = "3 Star"
        ratingPercentage = (ratingBreakdown.threeStar / numberOfRatings) * 100
    } else if (type === 2) {
        message = "2 Star"
        ratingPercentage = (ratingBreakdown.twoStar / numberOfRatings) * 100
    } else if (type === 1) {
        message = "1 Star"
        ratingPercentage = (ratingBreakdown.oneStar / numberOfRatings) * 100
    } else {
        message = "Unknown Rating"
    }

    return <div className={"flex gap-x-4 items-center"}>
        <div>
            <button onClick={() => onSelect(type)} className={"text-xs link"}>
                {message}
            </button>
        </div>
        <div>
            <progress className="progress progress-warning w-56" value={ratingPercentage} max="100"></progress>
        </div>
        <div className={"text-xs"}>
            {ratingPercentage}%
        </div>
    </div>
}


export default function ReviewBreakdown() {

    const [visibleReviews, setVisibleReviews] = useState<Review[]>([])

    const {
        data: reviews,
    } = useGetReviewsByUserNewQuery()
    if (!reviews) {
        return <div>Loading...</div>
    }
    return <div>
        <button className={"btn btn-primary"} onClick={() => setVisibleReviews([])}>CLEAR</button>
        <div className={"flex gap-x-4"}>
        <div>
            <div>Customer Reviews</div>
            <div><RatingStars rating={reviews.averageRating}/></div>
            <div>{reviews.averageRating} out of 5</div>
            <div>{reviews.totalNumberOfRatings} ratings</div>
            <RatingBreakdownDisplay type={5} ratingBreakdown={reviews.ratingBreakdown}
                                    numberOfRatings={reviews.totalNumberOfRatings}
                                    onSelect={(type: number) => {
                                        setVisibleReviews(reviews.fiveStarReviews)
                                    }}/>
            <RatingBreakdownDisplay type={4} ratingBreakdown={reviews.ratingBreakdown}
                                    numberOfRatings={reviews.totalNumberOfRatings}
                                    onSelect={(type: number) => {
                                        setVisibleReviews(reviews.fourStarReviews)
                                    }}/>
            <RatingBreakdownDisplay type={3} ratingBreakdown={reviews.ratingBreakdown}
                                    numberOfRatings={reviews.totalNumberOfRatings}
                                    onSelect={(type: number) => {
                                        setVisibleReviews(reviews.threeStarReviews)
                                    }}/>
            <RatingBreakdownDisplay type={2} ratingBreakdown={reviews.ratingBreakdown}
                                    numberOfRatings={reviews.totalNumberOfRatings}
                                    onSelect={(type: number) => {
                                        setVisibleReviews(reviews.twoStarReviews)
                                    }}/>
            <RatingBreakdownDisplay type={1} ratingBreakdown={reviews.ratingBreakdown}
                                    numberOfRatings={reviews.totalNumberOfRatings}
                                    onSelect={(type: number) => {
                                        setVisibleReviews(reviews.oneStarReviews)
                                    }}/>


        </div>
        <div>
            {visibleReviews.map(r => <div key={r.id}>
               Note: {r.note},  Customer: {r.customer.email}
            </div>)}
        </div>
        </div>


        <pre>{JSON.stringify(reviews, null, 2)}</pre>

    </div>
}