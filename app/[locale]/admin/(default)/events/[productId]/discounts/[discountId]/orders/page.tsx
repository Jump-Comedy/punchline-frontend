"use client";
import { useGetDiscountQuery } from "@store/apiSlice";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import useProduct from "@hooks/product";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import * as React from "react";
import DiscountOrders from "@components/discount-orders";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page({ params }: any) {
  const { product } = useProduct(params.productId);
  const { data: discount } = useGetDiscountQuery(params.discountId);
  const { createLiveViewUrl } = useLiveViewUrl();

  if (!product || !discount || !createLiveViewUrl) return <div>Loading...</div>;
  return (
    <div>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={createLiveViewUrl("/live/events")}
          text={"Manage Events"}
        />
        <BreadcrumbsLink
          href={`/admin/events/${product.id}/discounts`}
          text={`Promo Codes for ${product.title}`}
        />
        <BreadcrumbsLastItem text={`Orders for ${discount.code}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={`Orders for ${discount.code}`} />
      <DiscountOrders discountId={discount.id} />
    </div>
  );
}
