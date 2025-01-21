"use client";
import * as React from "react";
import { EventTabs } from "@components/event-tabs";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import EventEdit from "@components/event-edit";
import { useDocumentTitle } from "usehooks-ts";
import useProduct from "@hooks/product";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page({ params }: any) {
  const { product, refetch } = useProduct(params.productId);
  useDocumentTitle(product?.title ? product.title : "");
  const { createLiveViewUrl } = useLiveViewUrl();

  if (!product || !createLiveViewUrl) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={createLiveViewUrl("/live/events")}
          text={"Manage Events"}
        />
        <BreadcrumbsLastItem text={`Editing ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Edit Event"}>
        <EventTabs activeId={"edit"} product={product} />
      </PageNameNew>
      <EventEdit product={product} onSave={() => refetch()} />
    </>
  );
}
