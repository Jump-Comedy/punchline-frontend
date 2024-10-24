"use client";
import CampaignSteps from "../../../../../../../components/campaign-steps";
import * as React from "react";
import Link from "next/link";
import { FaAngleDoubleLeft, FaCircleNotch } from "react-icons/fa";
import { useRouter } from "next/navigation";
import useCampaign from "../../../../../../../hooks/get-campaign";
import usePublishCampaign from "../../../../../../../hooks/publish-campaign";
import CampaignReview from "../../../../../../../components/campaign-review";
import SendTestEmail from "../../../../../../../components/send-test-email";
import { useState } from "react";
import { CampaignStatus } from "../../../../../../../models/models";
import useSendCampaignTestEmail from "@hooks/send-campaign-test-email";

export default function Page({ params }: any) {
  const router = useRouter();
  const campaign = useCampaign(params.campaignId);
  const publishCampaign = usePublishCampaign();
  const [publishing, setPublishing] = useState(false);
  const { sendCampaignTestEmail } = useSendCampaignTestEmail();

  const publishCampaignHandler = async () => {
    setPublishing(true);
    await publishCampaign(params.campaignId);
    setPublishing(false);
    router.push(`/admin/marketing/campaigns/${params.campaignId}/finished`);
  };

  if (!campaign) return <div>Loading...</div>;
  return (
    <div className={"min-h-screen flex flex-col"}>
      <CampaignSteps step={4} />

      <div className={"flex gap-4 my-1 p-2 bg-gray-200 rounded-xl"}>
        <div className={"grow flex gap-x-4"}>
          <div className={"grow"}>
            <Link
              href={`/admin/marketing/campaigns/${campaign.id}`}
              className={"btn btn-primary"}
            >
              <FaAngleDoubleLeft /> Back
            </Link>
          </div>
          <div className={"flex items-center grow place-content-end gap-x-2"}>
            <SendTestEmail
              onSubmit={async (email: string) =>
                await sendCampaignTestEmail({
                  email,
                  campaign_id: params.campaignId,
                })
              }
            />
            {campaign.status === CampaignStatus.DRAFT.toString() && (
              <>
                {!publishing && (
                  <button
                    onClick={publishCampaignHandler}
                    className={"btn btn-primary"}
                  >
                    Publish
                  </button>
                )}
                {publishing && <FaCircleNotch className={"fa-spin h-8 w-8"} />}
              </>
            )}
          </div>
        </div>
      </div>

      <CampaignReview campaign={campaign} />
    </div>
  );
}
