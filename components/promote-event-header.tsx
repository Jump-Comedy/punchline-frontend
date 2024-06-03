import * as React from "react";
import { Product } from "../models/models";
import { EventTabs } from "./event-tabs";
import { PageNameNew } from "./page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";

export default function PromoteEventsHeader({ product }: { product: Product }) {
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={"/admin/marketing/campaigns"}
          text={"Manage Campaigns"}
        />
        <BreadcrumbsLastItem text={`Email Campaign for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={`Email Campaign for ${product.title}`}>
        <EventTabs activeId={"promote"} product={product} />
      </PageNameNew>
    </>
  );
}
