import RatingStars from "@components/rating-stars";
import { getVariantShowtimeOnly } from "@components/variant-info";
import { formatDate } from "@utils/date";
import * as React from "react";
import { Customer, Review } from "@models/models";
import { FaCircleCheck } from "react-icons/fa6";

export default function CustomerReview({
  review,
  customer,
  showProductTitle = true,
  showShowtime = true,
  showInCard = false,
}: {
  review: Review;
  customer?: Customer;
  showProductTitle?: boolean;
  showShowtime?: boolean;
  showInCard?: boolean;
}) {
  return (
    <div className={`${showInCard ? "shadow-md p-4" : ""}`}>
      <div className={"flex items-center gap-x-2 mb-2"}>
        <div>
          <RatingStars rating={review.rating} />
        </div>
        <div className={"text-xs"}>
          {customer ? (
            <>
              {customer.first_name} {customer.last_name}
            </>
          ) : (
            <div className={"flex gap-x-2 items-center"}>
              <FaCircleCheck className={"text-lg text-blue-600"} />
              <div>Verified Customer</div>
            </div>
          )}
        </div>
      </div>
      <div className={"text-sm text-gray-500 mb-2"}>
        {showProductTitle && <>{review.variant.product.title} - </>}
        {showShowtime && <>{getVariantShowtimeOnly(review.variant)}</>}
        <div className={"text-xs mt-1"}>
          Reviewed on {formatDate(review.created_at)}
        </div>
      </div>
      <div className={"whitespace-pre-wrap text-sm"}>{review.note}</div>
    </div>
  );
}
