"use client";
import * as React from "react";
import { useGetProductQuery } from "@store/apiSlice";
import { EventTabs } from "@components/event-tabs";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import "react-datepicker/dist/react-datepicker.css";
import EventEdit from "@components/event-edit";

export default function Page({ params }: any) {
  const { data: product, refetch } = useGetProductQuery(params.productId);

  if (!product) return <div>Loading...</div>;
  return (
    <div>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/events"} text={"Manage Events"} />
        <BreadcrumbsLastItem text={`Editing ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Edit Event"}>
        <EventTabs activeId={"edit"} product={product} />
      </PageNameNew>
      <EventEdit product={product} onSave={() => refetch()} />
    </div>
  );
}
