"use client";
import * as React from "react";
import Link from "next/link";
import { EventTabs } from "@components/event-tabs";
import { PageNameNew } from "@components/page-name-new";
import useProduct from "@hooks/product";
import Discounts from "@components/discounts";
import useProductDiscounts from "@hooks/product-discounts";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import { useDocumentTitle } from "usehooks-ts";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page({ params }: any) {
  const { product } = useProduct(params.productId);
  const { discounts, refetch } = useProductDiscounts(params.productId);
  useDocumentTitle("Promo Codes");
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
        <BreadcrumbsLastItem text={`Promo Codes for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Promo Codes"}>
        <EventTabs activeId={"discounts"} product={product} />
      </PageNameNew>
      <p className={"mb-2"}>
        This page shows event-level discounts. To see discounts the whole
        account, go to{" "}
        <Link href={"/admin/discounts"} className={"text-blue-500"}>
          Account Discounts
        </Link>
        .
      </p>
      <Discounts
        onChange={() => refetch()}
        discounts={discounts}
        productId={params.productId}
      />
    </>
  );
}
