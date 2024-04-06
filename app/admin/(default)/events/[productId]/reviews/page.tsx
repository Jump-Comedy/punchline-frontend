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
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";

export default function Page({ params }: any) {
  const { data: reviews } = useGetReviewsQuery(params.productId);
  const { data: product } = useGetProductQuery(params.productId);

  if (!product) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/events"} text={"Manage Events"} />
        <BreadcrumbsLink
          href={`/admin/events/${product.id}/edit`}
          text={"Edit Event"}
        />
        <BreadcrumbsLastItem text={`Reviews for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Reviews"}>
        <EventTabs activeId={"reviews"} product={product} />
      </PageNameNew>
      {reviews && reviews.items && <ReviewList reviews={reviews.items} />}
    </>
  );
}
