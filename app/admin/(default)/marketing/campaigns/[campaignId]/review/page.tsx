"use client"
import CampaignSteps from "../../../../../../../components/campaign-steps";
import {useLazyGetCampaignQuery, useUpdateCampaignStatusMutation} from "../../../../../../../store/apiSlice";
import * as React from "react";
import {useEffect, useState} from "react";
import {toast} from "react-toastify";
import {toastOptions} from "../../../../../../../utils/toast-options";
import Link from "next/link";
import {FaAngleDoubleLeft} from "react-icons/fa";
import {useRouter} from "next/navigation";
import CampaignInfo from "../../../../../../../components/campaign-info";
import {Campaign} from "../../../../../../../models/models";
import AutoResizableIframe from "../../../../../../../components/auto-resizable-iframe";
import useCampaign from "../../../../../../../hooks/get-campaign";
import usePublishCampaign from "../../../../../../../hooks/publish-campaign";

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
                <Link href={`/admin/marketing/campaigns/${campaign.id}`} className={"btn btn-ghost"}><FaAngleDoubleLeft/> Back</Link>
            </div>
            <div className={"flex grow place-content-end"}>
                <button onClick={publishCampaignHandler} className={"btn btn-primary"}>Publish</button>
            </div>
        </div>
        </div>

        <div className={"bg-gray-100 p-10 rounded-xl bordered mt-4"}>
            <div className={"flex gap-x-4 items-start"}>
                <div className="grow"><CampaignInfo campaign={campaign}/></div>
                <div className={"grow"}>
                    <AutoResizableIframe srcDoc={campaign.body}/>
                </div>
            </div>
        </div>


    </div>


}