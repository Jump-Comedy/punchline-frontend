"use client";
import {
  useGetProductQuery,
  useGetReviewsQuery,
} from "../../../../../../store/apiSlice";
import Link from "next/link";
import { EventTabs } from "../../../../../../components/event-tabs";
import * as React from "react";
import ReviewList from "../../../../../../components/review-list";
import { PageNameNew } from "../../../../../../components/page-name-new";

export default function Page({ params }: any) {
  const { data: reviews } = useGetReviewsQuery(params.productId);
  const { data: product } = useGetProductQuery(params.productId);

  if (!product) return <div>Loading...</div>;
  return (
    <>
      <div className="text-sm breadcrumbs">
        <ul>
          <li>
            <Link href={"/admin/events"}>Manage Events</Link>
          </li>
          {product && <li>Reviews for {product.title}</li>}
        </ul>
      </div>
      <PageNameNew title={"Reviews"}>
        <EventTabs activeId={"reviews"} product={product} />
      </PageNameNew>
      {reviews && reviews.items && <ReviewList reviews={reviews.items} />}
    </>
  );
}
