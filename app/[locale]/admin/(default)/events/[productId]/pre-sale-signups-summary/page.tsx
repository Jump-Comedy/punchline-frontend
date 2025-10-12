"use client";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import { PreSaleNotificationTabs } from "@components/pre-sale-notifications-tabs";
import { PageNameNew } from "@components/page-name-new";
import { EventTabs } from "@components/event-tabs";
import * as React from "react";
import useProduct from "@hooks/product";
import PreSaleNotificationsSummary from "@components/pre-sale-notifications-summary";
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
          href={createLiveViewUrl(`/live/admin/products/${product.id}/edit`)}
          text={"Edit Event"}
        />
        <BreadcrumbsLastItem text={`Pre-Sale Signups for ${product.title}`} />
      </BreadcrumbsWrapper>

      <PreSaleNotificationTabs
        active_id={"summary"}
        product_id={params.productId}
      />

      <PageNameNew title={"Overall Pre-Sale Signups"}>
        <EventTabs activeId={"pre-sale-signups"} product={product} />
      </PageNameNew>
      <PreSaleNotificationsSummary />
    </>
  );
}
