"use client";
import { PageNameNew } from "@components/page-name-new";
import MetaCampaignTabs from "@components/ad-campaigns/meta-campaign-tabs";
import useMetaCampaign from "@hooks/meta-campaign";
import LabelAndValue from "@components/label-and-value";
import React from "react";
import dayjs from "dayjs";
import {fromUtcString} from "@store/meta-create-ad-set-slice";
import {useDeleteMetaCampaignMutation, useGetAdPlatformCampaignQuery} from "@store/adsSlice";
import {useToastErrorHandler} from "@hooks/toast-error-handler";
import {useRouter} from "next/navigation";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";

export default function Page({ params }: any) {
  const { meta_campaign } = useMetaCampaign(params.adPlatformCampaignId);
  const {data: adPlatformCampaign} = useGetAdPlatformCampaignQuery(params.adPlatformCampaignId)
  const [deleteMetaCampaign] = useDeleteMetaCampaignMutation()
  const router = useRouter()
  const deleteCampaign = useToastErrorHandler(async () => {
    if (!adPlatformCampaign) return
    await deleteMetaCampaign({ad_platform_account_id: adPlatformCampaign.ad_platform_account.id, meta_campaign_id: meta_campaign.id}).unwrap()
    router.push("/admin/ad-campaigns")
  }, "Succesfully deleted")

  if (!meta_campaign || !adPlatformCampaign) return <div>Loading...</div>
  return (
    <>
        <BreadcrumbsWrapper>
            <BreadcrumbsLink text={"Campaigns"} href={"/admin/ad-campaigns"}/>
            <BreadcrumbsLastItem text={`${meta_campaign.name} Details`}/>
        </BreadcrumbsWrapper>

        <MetaCampaignTabs
        activeId={"campaign-details"}
        adPlatformCampaignId={Number(params.adPlatformCampaignId)}
      />
      <PageNameNew title={"Campaign Details"} />

        <button onClick={() => deleteCampaign()} className={"btn btn-warning"}>Delete</button>

        <div className="flex gap-4 bg-gray-100 rounded-xl p-4 w-fit">
            <div className={"grid grid-cols-2 gap-4"}>
                <LabelAndValue label={"Name"}>{meta_campaign.name}</LabelAndValue>
                <LabelAndValue label={"ID"}>{meta_campaign.id}</LabelAndValue>
                <LabelAndValue label={"Status"}>{meta_campaign.status}</LabelAndValue>
                <LabelAndValue label={"Objective"}>{meta_campaign.objective}</LabelAndValue>
                <LabelAndValue label={"Start Time"}>            {dayjs(fromUtcString(meta_campaign.start_time)).format("MMM DD, YYYY h:mm A")}
                </LabelAndValue>
            </div>
        </div>
    </>
  );
}
