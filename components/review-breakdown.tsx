"use client";
import {useGetReviewBreakdownByUserQuery, useLazyGetReviewsByUserQuery,} from "@store/apiSlice";
import {EventListFilterTypes, Product, RatingBreakdown, Review} from "@models/models";
import RatingStars from "./rating-stars";
import * as React from "react";
import {useEffect, useState} from "react";
import {getVariantShowtimeOnly} from "@components/variant-info";
import Image from "next/image";
import {formatDate} from "@utils/date";
import _ from "lodash";
import useProductsToManage from "@hooks/products-to-manage";
import Select, {MultiValue} from "react-select";
import {useErrorHandler} from "@hooks/error-handler";
import {usePostFeaturedReviewMutation} from "@store/adsSlice";
import {CheckIcon} from "@heroicons/react/solid";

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
    ratingPercentage = _.round(
      (ratingBreakdown.fiveStar / numberOfRatings) * 100,
    );
  } else if (type === 4) {
    message = "4 Star";
    ratingPercentage = _.round(
      (ratingBreakdown.fourStar / numberOfRatings) * 100,
    );
  } else if (type === 3) {
    message = "3 Star";
    ratingPercentage = _.round(
      (ratingBreakdown.threeStar / numberOfRatings) * 100,
    );
  } else if (type === 2) {
    message = "2 Star";
    ratingPercentage = _.round(
      (ratingBreakdown.twoStar / numberOfRatings) * 100,
    );
  } else if (type === 1) {
    message = "1 Star";
    ratingPercentage = _.round(
      (ratingBreakdown.oneStar / numberOfRatings) * 100,
    );
  } else {
    message = "Unknown Rating";
  }

  return (
    <div className={"flex gap-x-4 items-center"}>
      <div>
        <button
          onClick={() => onSelect(type)}
          className={"text-xs link whitespace-nowrap"}
        >
          {message}
        </button>
      </div>
      <div>
        <button
          onClick={() => onSelect(type)}
          className={"text-xs link whitespace-nowrap"}
        >
          <progress
            className="progress progress-warning w-56"
            value={ratingPercentage}
            max="100"
          ></progress>
        </button>
      </div>
      <div className={"text-xs"}>
        <button
          onClick={() => onSelect(type)}
          className={"text-xs link whitespace-nowrap"}
        >
          {ratingPercentage}%
        </button>
      </div>
    </div>
  );
};

export default function ReviewBreakdown({ productId }: { productId?: string }) {
  const [visibleReviews, setVisibleReviews] = useState<Review[]>([]);
  const [getReviewsByUser] = useLazyGetReviewsByUserQuery();
  const [withNotesOnly, setWithNotesOnly] = useState("0");
  const [rating, setRating] = useState<number>();
  const { data: reviews } = useGetReviewBreakdownByUserQuery({
    product_id: productId,
  });
  const [review, setReview] = useState<Review>()
  const products = useProductsToManage(EventListFilterTypes.SHOW_ALL);
  const [postFeaturedReview] = usePostFeaturedReviewMutation();
  const [selectedProducts, setSelectedProducts] = useState<Product[]>()
  const [render, setRender] = useState(0)
  useEffect(() => {
    getReviewsByUser({
      rating,
      with_notes_only: withNotesOnly,
      product_id: productId,
    }).then((r: any) => setVisibleReviews(r.data?.items as Review[]));
  }, [withNotesOnly, rating, render]);

  const featureReview = useErrorHandler(async () => {
    if (!review || !selectedProducts || selectedProducts?.length === 0) {
      setSelectedProducts(undefined);
      setReview(undefined);
      throw new Error("Please select a review")
    } else{
      await postFeaturedReview({ review_id: review.id, product_ids: selectedProducts.map(p => p.id) }).unwrap();
      setSelectedProducts(undefined);
      setReview(undefined);
      setRender(r => r + 1)
    }
  }, {successMessage: "Reviews featured"},);

  if (!reviews || !products) {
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
              <RatingStars rating={reviews.averageRating} />
            </div>
            <div className={"text-md"}>
              {_.round(reviews.averageRating, 1)} out of 5
            </div>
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
            setRating(type);
          }}
        />
        <RatingBreakdownDisplay
          type={4}
          ratingBreakdown={reviews.ratingBreakdown}
          numberOfRatings={reviews.totalNumberOfRatings}
          onSelect={async (type: number) => {
            setRating(type);
          }}
        />
        <RatingBreakdownDisplay
          type={3}
          ratingBreakdown={reviews.ratingBreakdown}
          numberOfRatings={reviews.totalNumberOfRatings}
          onSelect={async (type: number) => {
            setRating(type);
          }}
        />
        <RatingBreakdownDisplay
          type={2}
          ratingBreakdown={reviews.ratingBreakdown}
          numberOfRatings={reviews.totalNumberOfRatings}
          onSelect={async (type: number) => {
            setRating(type);
          }}
        />
        <RatingBreakdownDisplay
          type={1}
          ratingBreakdown={reviews.ratingBreakdown}
          numberOfRatings={reviews.totalNumberOfRatings}
          onSelect={async (type: number) => {
            setRating(type);
          }}
        />
      </div>

      <div className={"flex flex-col gap-y-4 w-full"}>
        <div className={"text-xl text-500 font-semibold"}>Review Details</div>

        <div className={"form-control"}>
          <div className={"flex gap-x-2 items-center"}>
            <input
              onClick={async (e: any) => {
                setWithNotesOnly(e.target.checked ? "1" : "0");
              }}
              type={"checkbox"}
              value={"1"}
              className={"checkbox"}
            />

            <span className={"label-text text-sm"}>
              Only show reviews with notes
            </span>
          </div>
        </div>

        {visibleReviews.length !== 0 ? (
            visibleReviews.map((r) => (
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
                        <div className={"text-xs mt-1"}>
                          Reviewed on {formatDate(r.created_at)}
                        </div>
                      </div>
                      <div className={"whitespace-pre-wrap"}>
                        {r.note}
                      </div>
                    </div>
                    <div className={"flex-none"}>
                      <Image
                          className={"rounded-box"}
                          alt={"Image"}
                          src={r.variant.product.thumbnail as string}
                          width={100}
                          height={100}
                      />
                      {r.featured_on_products.length !== 0 ? (
                          <div className="flex items-center pt-2">
                            <CheckIcon
                                className="flex-shrink-0 w-5 h-5 text-green-500"
                                aria-hidden="true"
                            />
                            <div>
                              <button className={"btn  btn-xs"} onClick={() => setReview(r)}>Featured
                              </button>
                            </div>
                          </div>) : (
                              <div className="flex items-center pl-5  pt-2">
                                <button className={"btn  btn-xs"} onClick={() => setReview(r)}>Feature
                                </button>
                              </div>
                          )
                      }

                    </div>
                  </div>
                </div>
            ))
        ) : (
            <div>No reviews to show</div>
        )}
      </div>

      {review && <dialog className={`modal modal-open`}>
        <div className={`modal-box`}>
          <h3 className="font-bold text-lg">Feature a Review</h3>
          <div className={"pt-2"}>
            <p>
              Select an event page to feature this review on
            </p>
          </div>
          <div className={"flex-col pt-4"}>
            <div>
              <Select
                  isMulti={true}
                  defaultValue={review.featured_on_products.map(fop => fop.product)}
                  placeholder={"Select an event"}
                  classNamePrefix="select"
                  getOptionLabel={(option) => option.title}
                  getOptionValue={(option) => option.id}
                  options={products}
                  onChange={(e: MultiValue<Product>) => {
                    if (!e) {
                      setSelectedProducts(undefined);
                    } else {
                      // @ts-ignore
                      setSelectedProducts(e);
                    }
                  }}
              />
            </div>
            <div className={"pt-8 grid grid-cols-2 gap-2"}>
              <button type={"button"} className={"btn"} onClick={() => setReview(undefined)}>Cancel</button>
              <button type={"button"} className={"btn btn-primary"} onClick={() => featureReview()}>Submit</button>
            </div>
          </div>
        </div>
      </dialog>}
    </div>
  );
}
