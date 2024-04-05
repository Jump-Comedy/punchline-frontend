"use client"
import {PageNameNew} from "@components/page-name-new";
import MetaTabs from "@components/ad-campaigns/meta-tabs";

export default function Page({params}: any) {



  return <>

      <MetaTabs activeId={"campaign-details"} adPlatformCampaignId={Number(params.adPlatformCampaignId)}/>
      <PageNameNew title={"Campaign Details"}/>
  </>
}
