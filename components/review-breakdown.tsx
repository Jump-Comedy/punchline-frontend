"use client";
import {
    useGetReviewBreakdownByUserQuery,
    useLazyGetReviewsByUserQuery
} from "@store/apiSlice";
import {RatingBreakdown, Review} from "@models/models";
import RatingStars from "./rating-stars";
import {useEffect, useState} from "react";
import {getVariantShowtimeOnly} from "@components/variant-info";
import Image from "next/image";
import {formatDate} from "@utils/date";
import _ from "lodash";

type ReviewLineProps = {
  ratingBreakdown: RatingBreakdown;
  type: number;
  numberOfRatings: number;
  onSelect: (type: number) => void;
};
const RatingBreakdownDisplay = ({
  ratingBreakdown,
  type,
  numberOfRatings,
  onSelect,
}: ReviewLineProps) => {
  let message = "";
  let ratingPercentage: number = 0;
  if (type === 5) {
    message = "5 Star";
    ratingPercentage = _.round((ratingBreakdown.fiveStar / numberOfRatings) * 100);
  } else if (type === 4) {
    message = "4 Star";
    ratingPercentage = _.round((ratingBreakdown.fourStar / numberOfRatings) * 100);
  } else if (type === 3) {
    message = "3 Star";
    ratingPercentage = _.round((ratingBreakdown.threeStar / numberOfRatings) * 100);
  } else if (type === 2) {
    message = "2 Star";
    ratingPercentage = _.round((ratingBreakdown.twoStar / numberOfRatings) * 100);
  } else if (type === 1) {
    message = "1 Star";
    ratingPercentage = _.round((ratingBreakdown.oneStar / numberOfRatings) * 100);
  } else {
    message = "Unknown Rating";
  }

  return (
    <div className={"flex gap-x-4 items-center"}>
      <div>
        <button onClick={() => onSelect(type)} className={"text-xs link whitespace-nowrap"}>
          {message}
        </button>
      </div>
        <div>
            <button onClick={() => onSelect(type)} className={"text-xs link whitespace-nowrap"}>
                <progress
                    className="progress progress-warning w-56"
                    value={ratingPercentage}
                    max="100"
                ></progress>
            </button>
        </div>
        <div className={"text-xs"}>
            <button onClick={() => onSelect(type)} className={"text-xs link whitespace-nowrap"}>
          {ratingPercentage}%
        </button>
      </div>
    </div>
  );
};

export default function ReviewBreakdown({productId}: {productId?: string}) {

  const [visibleReviews, setVisibleReviews] = useState<Review[]>([]);
  const [getReviewsByUser] = useLazyGetReviewsByUserQuery();
  const [withNotesOnly, setWithNotesOnly] = useState("0");
  const [rating, setRating] = useState<number>();
  const { data: reviews } = useGetReviewBreakdownByUserQuery({product_id: productId});

    useEffect(() => {
        getReviewsByUser({rating, with_notes_only: withNotesOnly, product_id: productId}).then((r: any) => setVisibleReviews(r.data?.items as Review[]))
    }, [withNotesOnly, rating]);

  if (!reviews) {
    return <div>Loading...</div>;
  }

  return (
      <div className={"flex flex-col lg:flex-row gap-y-6 lg:gap-x-4"}>

          <div className={"bg-base-100 shadow-xl p-4 h-fit"}>

              <div>
                  <div className={"text-2xl text-500 font-semibold mb-2"}>
                      Customer Reviews
                  </div>
                  <div className={"flex items-center gap-x-2 mb-2"}>
                      <div>
                          <RatingStars rating={reviews.averageRating}/>
                      </div>
                      <div className={"text-md"}>{_.round(reviews.averageRating, 1)} out of 5</div>
                  </div>
                  <div className={"text-sm text-gray-500 mb-2"}>
                      {reviews.totalNumberOfRatings} ratings
                  </div>
              </div>
              <RatingBreakdownDisplay
                  type={5}
                  ratingBreakdown={reviews.ratingBreakdown}
                  numberOfRatings={reviews.totalNumberOfRatings}
                  onSelect={async (type: number) => {
                      setRating(type)

                  }}
              />
              <RatingBreakdownDisplay
                  type={4}
                  ratingBreakdown={reviews.ratingBreakdown}
                  numberOfRatings={reviews.totalNumberOfRatings}
                  onSelect={async (type: number) => {
                      setRating(type)
                  }}
              />
              <RatingBreakdownDisplay
                  type={3}
                  ratingBreakdown={reviews.ratingBreakdown}
                  numberOfRatings={reviews.totalNumberOfRatings}
                  onSelect={async (type: number) => {
                      setRating(type)
                  }}
              />
              <RatingBreakdownDisplay
                  type={2}
                  ratingBreakdown={reviews.ratingBreakdown}
                  numberOfRatings={reviews.totalNumberOfRatings}
                  onSelect={async (type: number) => {
                      setRating(type)

                  }}
              />
              <RatingBreakdownDisplay
                  type={1}
                  ratingBreakdown={reviews.ratingBreakdown}
                  numberOfRatings={reviews.totalNumberOfRatings}
                  onSelect={async (type: number) => {
                      setRating(type)
                  }}
              />
          </div>

          <div className={"flex flex-col gap-y-4 w-full"}>
              <div className={"text-xl text-500 font-semibold"}>Review Details</div>

              <div className={"form-control"}>
                  <div className={"flex gap-x-2 items-center"}>
                      <input onClick={async (e: any) => {
                          setWithNotesOnly(e.target.checked ? "1" : "0")
                      }
                      } type={"checkbox"} value={"1"} className={"checkbox"}/>

                      <span className={"label-text text-sm"}>Only show reviews with notes</span>
                  </div>
              </div>

              {visibleReviews.length !== 0 ? visibleReviews.map((r) => (
                  <div key={r.id}>
                      <div className={"flex justify-between shadow-md p-4"}>
                      <div>
                                  <div className={"flex items-center gap-x-2 mb-2"}>
                                      <div>
                                          <RatingStars rating={r.rating}/>
                                      </div>
                                      <div className={"text-xs"}>
                                          {r.customer.first_name} {r.customer.last_name}
                                      </div>
                                  </div>
                                  <div className={"text-sm text-gray-500 mb-2"}>
                                      {r.variant.product.title} -{" "}
                                      {getVariantShowtimeOnly(r.variant)}
                                      <div className={"text-xs mt-1"}>Reviewed on {formatDate(r.created_at)}</div>
                                  </div>
                                  <div className={"whitespace-pre-wrap"}>{r.note}</div>
                              </div>
                              <div className={"flex-none"}>
                                  <Image className={"rounded-box"}
                                         alt={"Image"}
                                         src={r.variant.product.thumbnail as string}
                                         width={100}
                                         height={100}
                                  />
                              </div>
                          </div>
                      </div>
              )) : <div>
                  No reviews to show
              </div>}
          </div>
      </div>
  );
}
