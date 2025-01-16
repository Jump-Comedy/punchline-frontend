"use client";
import {
  EventListFilterTypes,
  Product,
  Review,
  ReviewAnalyzerResults,
} from "@models/models";
import RatingStars from "./rating-stars";
import * as React from "react";
import { useState } from "react";
import Image from "next/image";
import _ from "lodash";
import Select, { MultiValue } from "react-select";
import { useErrorHandler } from "@hooks/error-handler";
import { usePostFeaturedReviewMutation } from "@store/adsSlice";
import { CheckIcon } from "@heroicons/react/solid";
import CustomerReview from "@components/customer-review";
import { useReviewsSummary } from "@hooks/reviews-summary";
import usePaginationContext from "@hooks/pagination-params";
import useReviews, { ReviewsFilterParams } from "@hooks/reviews";
import PaginationControls from "@components/pagination-controls";
import useAdminEvents from "@hooks/admin-events";

type ReviewLineProps = {
  ratingBreakdown: ReviewAnalyzerResults;
  type: number;
  onSelect: (type: number) => void;
};
const RatingBreakdownDisplay = ({
  ratingBreakdown,
  type,
  onSelect,
}: ReviewLineProps) => {
  let message = "";
  let ratingPercentage: number = 0;
  if (type === 5) {
    message = "5 Star";
    ratingPercentage = _.round(
      (ratingBreakdown.five_star / ratingBreakdown.total_ratings) * 100,
    );
  } else if (type === 4) {
    message = "4 Star";
    ratingPercentage = _.round(
      (ratingBreakdown.four_star / ratingBreakdown.total_ratings) * 100,
    );
  } else if (type === 3) {
    message = "3 Star";
    ratingPercentage = _.round(
      (ratingBreakdown.three_star / ratingBreakdown.total_ratings) * 100,
    );
  } else if (type === 2) {
    message = "2 Star";
    ratingPercentage = _.round(
      (ratingBreakdown.two_star / ratingBreakdown.total_ratings) * 100,
    );
  } else if (type === 1) {
    message = "1 Star";
    ratingPercentage = _.round(
      (ratingBreakdown.one_star / ratingBreakdown.total_ratings) * 100,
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
  const [filter_params, setFilterParams] = useState<ReviewsFilterParams>({
    with_notes_only: "0",
    featured_review_only: "0",
    product_id: productId,
  });
  const { reviewsSummary: reviews_summary } = useReviewsSummary({
    product_id: productId,
  });
  const [review, setReview] = useState<Review>();
  const { events: products } = useAdminEvents(
    { filter_type: EventListFilterTypes.SHOW_ALL },
    {
      paginate: false,
    },
  );
  const [postFeaturedReview] = usePostFeaturedReviewMutation();
  const [selectedProducts, setSelectedProducts] = useState<Product[]>();
  const pagination = usePaginationContext({ order_by: "created_at" });

  const { reviews, metadata, refetch } = useReviews(
    filter_params,
    pagination.pagination_params,
  );

  const featureReview = useErrorHandler(
    async () => {
      if (!review || !selectedProducts) return;
      await postFeaturedReview({
        review_id: review.id,
        product_ids: selectedProducts.map((p) => p.id),
      }).unwrap();
      setSelectedProducts(undefined);
      setReview(undefined);
      refetch();
    },
    { successMessage: "Reviews updated", showLoader: true },
  );

  if (!reviews || !products || !reviews_summary) {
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
              <RatingStars rating={reviews_summary.average_rating} />
            </div>
            <div className={"text-md"}>
              {_.round(reviews_summary.average_rating, 1)} out of 5
            </div>
          </div>
          <div className={"text-sm text-gray-500 mb-2"}>
            {reviews_summary.total_ratings} ratings
          </div>
        </div>
        <RatingBreakdownDisplay
          type={5}
          ratingBreakdown={reviews_summary}
          onSelect={async (rating: number) => {
            setFilterParams((params) => ({ ...params, rating }));
            pagination.first();
          }}
        />
        <RatingBreakdownDisplay
          type={4}
          ratingBreakdown={reviews_summary}
          onSelect={async (rating: number) => {
            setFilterParams((params) => ({ ...params, rating }));
            pagination.first();
          }}
        />
        <RatingBreakdownDisplay
          type={3}
          ratingBreakdown={reviews_summary}
          onSelect={async (rating: number) => {
            setFilterParams((params) => ({ ...params, rating }));
            pagination.first();
          }}
        />
        <RatingBreakdownDisplay
          type={2}
          ratingBreakdown={reviews_summary}
          onSelect={async (rating: number) => {
            setFilterParams((params) => ({ ...params, rating }));
            pagination.first();
          }}
        />
        <RatingBreakdownDisplay
          type={1}
          ratingBreakdown={reviews_summary}
          onSelect={async (rating: number) => {
            setFilterParams((params) => ({ ...params, rating }));
            pagination.first();
          }}
        />
      </div>

      <div className={"flex flex-col gap-y-4 w-full"}>
        <div className={"text-xl text-500 font-semibold"}>Review Details</div>

        <div
          className={
            "grid grid-cols-1 md:grid-cols-2 gap-2 auto-cols-min justify-self-start"
          }
        >
          <div className={"form-control"}>
            <div className={"flex gap-x-2 items-center"}>
              <input
                onClick={async (e: any) => {
                  setFilterParams((params) => ({
                    ...params,
                    with_notes_only: e.target.checked ? "1" : "0",
                  }));
                  pagination.first();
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

          <div className={"form-control"}>
            <div className={"flex gap-x-2 items-center"}>
              <input
                onClick={async (e: any) => {
                  setFilterParams((params) => ({
                    ...params,
                    featured_review_only: e.target.checked ? "1" : "0",
                  }));
                  pagination.first();
                }}
                type={"checkbox"}
                value={"1"}
                className={"checkbox"}
              />
              <span className={"label-text text-sm"}>
                Only show featured reviews
              </span>
            </div>
          </div>
        </div>

        {reviews.length !== 0 ? (
          reviews.map((r) => (
            <div key={r.id}>
              <div className={"flex justify-between shadow-md p-4"}>
                <CustomerReview review={r} customer={r.customer} />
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
                        <button
                          className={"btn  btn-xs"}
                          onClick={() => {
                            console.log(
                              "review is ",
                              JSON.stringify(r, null, 2),
                            );
                            setReview(r);
                          }}
                        >
                          Featured
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center pl-5  pt-2">
                      <button
                        className={"btn  btn-xs"}
                        onClick={() => setReview(r)}
                      >
                        Feature
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div>No reviews to show</div>
        )}
        <PaginationControls pagination={pagination} metadata={metadata} />
      </div>

      {review && (
        <dialog className={`modal modal-open`}>
          <div
            className={`modal-box h-full md:h-fit w-full md:max-w-lg overflow-visible`}
          >
            <h3 className="font-bold text-lg">Feature a Review</h3>
            <div className={"pt-2"}>
              <p>Select an event page to feature this review on</p>
            </div>
            <div className={"flex-col pt-4"}>
              <div>
                <Select
                  isMulti={true}
                  defaultValue={review.featured_on_products.map(
                    (fop) => fop.product,
                  )}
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
                <button
                  type={"button"}
                  className={"btn"}
                  onClick={() => setReview(undefined)}
                >
                  Cancel
                </button>
                <button
                  type={"button"}
                  className={"btn btn-primary"}
                  onClick={() => featureReview()}
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}
