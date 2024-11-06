"use client";
import FinishedCampaign from "../../../../../../../../components/finished-campaign";
import * as React from "react";
import useCampaign from "../../../../../../../../hooks/get-campaign";
import PromoteEventsHeader from "../../../../../../../../components/promote-event-header";
import useProduct from "@hooks/product";

export default function Page({ params }: any) {
  const campaign = useCampaign(params.campaignId);
  const { product } = useProduct(params.productId);

  if (!campaign || !product) return <div>Loading...</div>;
  return (
    <>
      <PromoteEventsHeader product={product} />
      <FinishedCampaign campaign={campaign} />
    </>
  );
}
