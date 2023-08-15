"use client"
import CampaignSteps from "../../../../../../../components/campaign-steps";
import * as React from "react";
import Link from "next/link";
import {FaAngleDoubleLeft} from "react-icons/fa";
import {useRouter} from "next/navigation";
import useCampaign from "../../../../../../../hooks/get-campaign";
import usePublishCampaign from "../../../../../../../hooks/publish-campaign";
import CampaignReview from "../../../../../../../components/campaign-review";
import SendTestEmail from "../../../../../../../components/send-test-email";

export default function Page({params}: any) {
    const router = useRouter()
    const campaign = useCampaign(params.campaignId)
    const publishCampaign = usePublishCampaign()

    const publishCampaignHandler = async () => {
        await publishCampaign(params.campaignId)
        router.push(`/admin/marketing/campaigns/${params.campaignId}/finished`)
    }

    if (!campaign) return <div>Loading...</div>
    return <div className={"min-h-screen flex flex-col"}>

        <CampaignSteps step={4}/>

        <div className={"flex gap-4 my-1 p-2 bg-gray-200 rounded-xl"}>
        <div className={"grow flex gap-x-4"}>
            <div className={"grow"}>
                <Link href={`/admin/marketing/campaigns/${campaign.id}`} className={"btn btn-primary"}><FaAngleDoubleLeft/> Back</Link>
            </div>
            <div className={"flex grow place-content-end gap-x-2"}>
                <SendTestEmail campaignId={campaign.id}/>
                <button onClick={publishCampaignHandler} className={"btn btn-primary"}>Publish</button>
            </div>
        </div>
        </div>

        <CampaignReview campaign={campaign}/>


    </div>


}