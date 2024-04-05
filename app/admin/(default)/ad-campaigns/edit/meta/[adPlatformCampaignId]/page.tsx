"use client";
import { PageNameNew } from "@components/page-name-new";
import MetaTabs from "@components/ad-campaigns/meta-tabs";
import useMetaCampaign from "@hooks/meta-campaign";

export default function Page({ params }: any) {
  const { meta_campaign } = useMetaCampaign(params.adPlatformCampaignId);

  return (
    <>
      <MetaTabs
        activeId={"campaign-details"}
        adPlatformCampaignId={Number(params.adPlatformCampaignId)}
      />
      <PageNameNew title={"Campaign Details"} />

      <pre>{JSON.stringify(meta_campaign, null, 2)}</pre>
    </>
  );
}
