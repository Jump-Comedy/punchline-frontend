"use client"
import CampaignInfo from "../../../../../../../../components/campaign-info";
import AutoResizableIframe from "../../../../../../../../components/auto-resizable-iframe";
import * as React from "react";
import useCampaign from "../../../../../../../../hooks/get-campaign";
import usePublishCampaign from "../../../../../../../../hooks/publish-campaign";
import {useRouter} from "next/navigation";
import PromoteEventsHeader from "../../../../../../../../components/promote-event-header";
import {useGetProductQuery} from "../../../../../../../../store/apiSlice";

export default function Page({params}: any) {
    const campaign = useCampaign(params.campaignId)
    const publishCampaign = usePublishCampaign()
    const router = useRouter()
    const {data: product} = useGetProductQuery(params.productId)

    const publishCampaignHandler = async () => {
        await publishCampaign(params.campaignId)
        router.push(`/admin/events/${params.productId}/promote/${params.campaignId}/finished`)
    }

    if (!campaign || !product) return <div>Loading...</div>
    return <>
        <PromoteEventsHeader product={product}/>
        <div className={"bg-gray-100 p-10 rounded-xl bordered mt-4"}>
        <div className={"flex gap-x-4 items-start"}>
            <div className="grow"><CampaignInfo campaign={campaign}/></div>

            <button className={"btn btn-primary"} onClick={publishCampaignHandler}>Publish</button>
            <div className={"grow"}>
                <AutoResizableIframe srcDoc={campaign.body}/>
            </div>
        </div>
    </div></>
}