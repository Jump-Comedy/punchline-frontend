"use client";
import { PreSaleNotificationTabs } from "@components/pre-sale-notifications-tabs";
import PreSaleNotificationsList from "@components/pre-sale-notifications-list";
import useProduct from "@hooks/product";
import { PageNameNew } from "@components/page-name-new";
import { EventTabs } from "@components/event-tabs";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import * as React from "react";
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
        active_id={"product"}
        product_id={params.productId}
      />

      <PageNameNew title={"Pre-Sale Signups"}>
        <EventTabs activeId={"pre-sale-signups"} product={product} />
      </PageNameNew>
      <PreSaleNotificationsList product_id={params.productId} />
    </>
  );
}
