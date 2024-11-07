"use client";
import * as React from "react";
import { EventTabs } from "@components/event-tabs";
import { PageNameNew } from "@components/page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import useProduct from "@hooks/product";
import TicketList from "@components/ticket-list";
import { useDocumentTitle } from "usehooks-ts";

export default function Page({ params }: any) {
  useDocumentTitle("Tickets");
  const { product } = useProduct(params.productId);

  if (!product) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/events"} text={"Manage Events"} />
        <BreadcrumbsLink
          href={`/admin/events/${product.id}/edit`}
          text={"Edit Event"}
        />
        <BreadcrumbsLastItem text={`Tickets for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Event Tickets"}>
        <EventTabs activeId={"tickets"} product={product} />
      </PageNameNew>
      <TicketList product={product} />
    </>
  );
}
