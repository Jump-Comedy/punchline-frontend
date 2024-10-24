"use client";
import * as React from "react";
import useCampaign from "../../../../../../../../hooks/get-campaign";
import usePublishCampaign from "../../../../../../../../hooks/publish-campaign";
import { useRouter } from "next/navigation";
import PromoteEventsHeader from "../../../../../../../../components/promote-event-header";
import { useGetProductQuery } from "../../../../../../../../store/apiSlice";
import CampaignSteps from "../../../../../../../../components/campaign-steps";
import Link from "next/link";
import { FaAngleDoubleLeft, FaCircleNotch } from "react-icons/fa";
import CampaignReview from "../../../../../../../../components/campaign-review";
import SendTestEmail from "../../../../../../../../components/send-test-email";
import { useState } from "react";
import useSendCampaignTestEmail from "@hooks/send-campaign-test-email";

export default function Page({ params }: any) {
  const campaign = useCampaign(params.campaignId);
  const publishCampaign = usePublishCampaign();
  const router = useRouter();
  const { data: product } = useGetProductQuery(params.productId);
  const [publishing, setPublishing] = useState(false);
  const { sendCampaignTestEmail } = useSendCampaignTestEmail();

  const publishCampaignHandler = async () => {
    setPublishing(true);
    await publishCampaign(params.campaignId);
    setPublishing(false);
    router.push(
      `/admin/events/${params.productId}/promote/${params.campaignId}/finished`,
    );
  };

  if (!campaign || !product) return <div>Loading...</div>;
  return (
    <>
      <PromoteEventsHeader product={product} />
      <CampaignSteps step={4} skipDesignSelect={true} />
      <div className={"flex gap-4 my-1 p-2 bg-gray-100 rounded-xl"}>
        <div className={"grow flex gap-x-4"}>
          <div className={"grow"}>
            <Link
              href={`/admin/events/${params.productId}/promote/${params.campaignId}`}
              className={"btn btn-primary"}
            >
              <FaAngleDoubleLeft /> Back
            </Link>
          </div>
          <div className={"flex grow place-content-end gap-x-2"}>
            <SendTestEmail
              onSubmit={async (email: string) =>
                await sendCampaignTestEmail({
                  email,
                  campaign_id: params.campaignId,
                })
              }
            />{" "}
            {!publishing && (
              <button
                onClick={publishCampaignHandler}
                className={"btn btn-primary"}
              >
                Publish
              </button>
            )}
            {publishing && <FaCircleNotch className={"fa-spin h-8 w-8"} />}
          </div>
        </div>
      </div>
      <CampaignReview campaign={campaign} />
    </>
  );
}
