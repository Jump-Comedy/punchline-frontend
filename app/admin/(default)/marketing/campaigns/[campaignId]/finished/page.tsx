"use client";
import { useGetCampaignQuery } from "../../../../../../../store/apiSlice";
import { FaCheckCircle } from "react-icons/fa";
import Link from "next/link";
import * as React from "react";
import CampaignSteps from "../../../../../../../components/campaign-steps";
import CampaignInfo from "../../../../../../../components/campaign-info";
import AutoResizableIframe from "../../../../../../../components/auto-resizable-iframe";
import FinishedCampaign from "../../../../../../../components/finished-campaign";

export default function Page({ params }: any) {
  const { data: campaign } = useGetCampaignQuery(params.campaignId);

  if (!campaign) return <div>Loading...</div>;
  return (
    <>
      <CampaignSteps step={5} />

      <div className={"flex gap-4 my-1 p-2 bg-gray-200 rounded-xl"}>
        <div className={"grow flex gap-x-4 place-content-end"}>
          <Link
            className={"btn btn-primary"}
            href={"/admin/marketing/campaigns"}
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
