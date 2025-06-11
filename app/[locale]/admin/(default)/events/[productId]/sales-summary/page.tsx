"use client";
import { EventTabs } from "@components/event-tabs";
import * as React from "react";
import useProduct from "@hooks/product";
import { useGetSingleProductSalesSummaryQuery } from "@store/apiSlice";
import SalesSummary from "@components/sales-summary";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import CopyPublicSalesSummary from "@components/copy-public-sales-summary";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page({ params }: any) {
  const { product } = useProduct(params.productId);
  const { data: items } = useGetSingleProductSalesSummaryQuery(
    params.productId,
  );
  const { createLiveViewUrl } = useLiveViewUrl();

  if (!product || !items || !createLiveViewUrl) return <div>Loading...</div>;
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
        <BreadcrumbsLastItem text={`Sales Summary for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Sales Summary"}>
        <EventTabs activeId={"sales-summary"} product={product} />
      </PageNameNew>
      <div className={"flex justify-end mb-2"}>
        <CopyPublicSalesSummary productId={product.id} />
      </div>

      <SalesSummary items={items} />
    </>
  );
}
