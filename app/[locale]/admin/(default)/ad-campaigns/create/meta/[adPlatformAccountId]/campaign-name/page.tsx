"use client";
import { PageNameNew } from "@components/page-name-new";
import CreateMetaCampaign from "@components/ad-campaigns/create-meta-campaign";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import React, { use } from "react";

export default function Page(props: any) {
  const params = use(props.params);
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/ad-campaigns"} text={"Campaigns"} />
        <BreadcrumbsLink
          href={"/admin/ad-campaigns/create"}
          text={"Select Ad Platform"}
        />
        <BreadcrumbsLastItem text={"Select Campaign Name & Goal"} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Select Campaign Name & Goal"} />
      <CreateMetaCampaign adPlatformAccountId={params.adPlatformAccountId} />
    </>
  );
}
