import CustomerBasicInfo from "./customer-basic-info";
import RatingStars from "./rating-stars";
import { getVariantShowtimeOnly } from "./variant-info";
import * as React from "react";
import { Review } from "../models/models";
import Image from "next/image";

type ReviewListProps = {
  reviews: Review[];
  showDetailShowInfo?: boolean;
  showThumbnail?: boolean;
};
export default function ReviewList({
  reviews,
  showDetailShowInfo,
  showThumbnail,
}: ReviewListProps) {
  return (
    <div className={"flex flex-wrap gap-4"}>
      {reviews && reviews.length !== 0 ? (
        <>
          {reviews.map((r) => (
            <div key={r.id} className="card w-80 bg-base-100 shadow-xl">
              {showThumbnail && (
                <figure className="px-5 pt-5">
                  <Image
                    alt={r.variant.product.title}
                    className={"rounded-xl"}
                    height={200}
                    width={200}
                    src={r.variant.product.thumbnail as string}
                  />
                </figure>
              )}
              {r.participant && (
                <div className={"m-auto badge-accent rounded-xl p-2 my-2"}>
                  {r.participant.name}
                </div>
              )}
              <div className="card-body items-center text-center">
                {showDetailShowInfo ? (
                  <div>
                    <div>{r.variant.product.title}</div>
                    <div className={"text-xs text-gray-500"}>
                      {getVariantShowtimeOnly(r.variant)}
                    </div>
                  </div>
                ) : (
                  getVariantShowtimeOnly(r.variant)
                )}
                <p className={"text-gray-500"}>
                  <CustomerBasicInfo customer={r.customer} />
                </p>
                {r.note && <p className={"text-gray-800"}>{r.note}</p>}
                <RatingStars rating={r.rating} />
              </div>
            </div>
          ))}
        </>
      ) : (
        "No Reviews found"
      )}
    </div>
  );
}
