"use client";
import MetaAdSet from "@components/ad-campaigns/meta-ad-set";
import React, { use } from "react";
import { useGetAdPlatformCampaignQuery } from "@store/adsSlice";
import { PageNameNew } from "@components/page-name-new";
import MetaAdSetTabs from "@components/ad-campaigns/meta-ad-set-tabs";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import useMetaAdSetByCampaign from "@hooks/meta-ad-set-by-campaign";
import useMetaCampaign from "@hooks/meta-campaign";

export default function Page(props: any) {
  const params = use(props.params);
  const { data: adPlatformCampaign } = useGetAdPlatformCampaignQuery(
    params.adPlatformCampaignId,
  );
  const { meta_ad_set } = useMetaAdSetByCampaign(
    params.adPlatformCampaignId,
    params.metaAdSetId,
  );
  const { meta_campaign } = useMetaCampaign(params.adPlatformCampaignId);
  if (!adPlatformCampaign || !meta_ad_set || !meta_campaign)
    return <div>Loading...</div>;

  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink text={"Campaigns"} href={"/admin/ad-campaigns"} />
        <BreadcrumbsLink
          text={`${meta_campaign.name} Ad Sets`}
          href={`/admin/ad-campaigns/edit/meta/${adPlatformCampaign.id}/ad-sets`}
        />
        <BreadcrumbsLastItem text={`${meta_ad_set.name} Details`} />
      </BreadcrumbsWrapper>

      <MetaAdSetTabs
        activeId={"ad-set-details"}
        metaAdSetId={params.metaAdSetId}
        adPlatformCampaignId={adPlatformCampaign.id}
      />
      <PageNameNew title={"Ad Set Details"} />
      <div className={"flex gap-x-2 items-center"}>
        <MetaAdSet
          adPlatformCampaignId={Number(params.adPlatformCampaignId)}
          showTargeting={false}
          showDetails={true}
          metaAdSetId={params.metaAdSetId}
          adPlatformAccountId={adPlatformCampaign.ad_platform_account.id}
        />
      </div>
    </>
  );
}
