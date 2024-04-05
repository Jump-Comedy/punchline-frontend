"use client";
import { PageNameNew } from "@components/page-name-new";
import CreateMetaCampaign from "@components/ad-campaigns/create-meta-campaign";

export default function Page({ params }: any) {
  return (
    <>
      <PageNameNew title={"Select Campaign Name & Goal"} />
      <CreateMetaCampaign
        adPlatformAccountId={Number(params.adPlatformAccountId)}
      />
    </>
  );
}
