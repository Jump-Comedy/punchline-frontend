import * as React from "react";
import { Product } from "../models/models";
import { EventTabs } from "./event-tabs";
import { PageNameNew } from "./page-name-new";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function PromoteEventsHeader({ product }: { product: Product }) {
  const { createLiveViewUrl } = useLiveViewUrl();
  if (!createLiveViewUrl) return <div></div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={createLiveViewUrl("/live/admin/email-campaigns")}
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
