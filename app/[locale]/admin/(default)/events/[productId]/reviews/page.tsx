"use client";
import { EventTabs } from "@components/event-tabs";
import * as React from "react";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import ReviewBreakdown from "@components/review-breakdown";
import useProduct from "@hooks/product";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page({ params }: any) {
  const { product } = useProduct(params.productId);
  const { createLiveViewUrl } = useLiveViewUrl();

  if (!product || !createLiveViewUrl) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={createLiveViewUrl("/live/events")}
          text={"Manage Events"}
        />
        <BreadcrumbsLink
          href={`/admin/events/${product.id}/edit`}
          text={"Edit Event"}
        />
        <BreadcrumbsLastItem text={`Reviews for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Reviews"}>
        <EventTabs activeId={"reviews"} product={product} />
      </PageNameNew>
      <ReviewBreakdown productId={params.productId} />
    </>
  );
}
