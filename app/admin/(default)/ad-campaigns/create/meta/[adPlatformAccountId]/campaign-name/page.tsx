"use client";
import { PageNameNew } from "@components/page-name-new";
import CreateMetaCampaign from "@components/ad-campaigns/create-meta-campaign";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import React from "react";
import AdsHelpMessage from "@components/ad-campaigns/ads-help-message";

export default function Page({ params }: any) {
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
      <AdsHelpMessage />
      <CreateMetaCampaign adPlatformAccountId={params.adPlatformAccountId} />
    </>
  );
}
