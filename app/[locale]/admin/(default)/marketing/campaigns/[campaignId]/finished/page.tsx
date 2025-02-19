"use client";
import { useGetCampaignQuery } from "@store/apiSlice";
import Link from "next/link";
import * as React from "react";
import CampaignSteps from "@components/campaign-steps";
import FinishedCampaign from "@components/finished-campaign";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page({ params }: any) {
  const { data: campaign } = useGetCampaignQuery(params.campaignId);
  const { createLiveViewUrl } = useLiveViewUrl();
  if (!campaign || !createLiveViewUrl) return <div>Loading...</div>;
  return (
    <>
      <CampaignSteps step={5} />

      <div className={"flex gap-4 my-1 p-2 bg-gray-200 rounded-xl"}>
        <div className={"grow flex gap-x-4 place-content-end"}>
          <Link
            className={"btn btn-primary"}
            href={createLiveViewUrl("/live/admin/email-campaigns")}
          >
            Back to Campaign List
          </Link>
          <Link className={"btn btn-primary"} href={"/admin"}>
            Back to Admin
          </Link>
        </div>
      </div>

      <FinishedCampaign campaign={campaign} />
    </>
  );
}
