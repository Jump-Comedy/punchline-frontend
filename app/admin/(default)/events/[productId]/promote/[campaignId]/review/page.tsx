"use client"
import CampaignInfo from "../../../../../../../../components/campaign-info";
import AutoResizableIframe from "../../../../../../../../components/auto-resizable-iframe";
import * as React from "react";
import useCampaign from "../../../../../../../../hooks/get-campaign";
import usePublishCampaign from "../../../../../../../../hooks/publish-campaign";
import {useRouter} from "next/navigation";
import PromoteEventsHeader from "../../../../../../../../components/promote-event-header";
import {useGetProductQuery} from "../../../../../../../../store/apiSlice";
import CampaignSteps from "../../../../../../../../components/campaign-steps";
import Link from "next/link";
import {FaAngleDoubleLeft, FaAngleDoubleRight} from "react-icons/fa";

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
        <CampaignSteps step={4} skipDesignSelect={true}/>
        <div className={"flex gap-4 my-1 p-2 bg-gray-100 rounded-xl"}>
            <div className={"grow flex gap-x-4"}>
                <div className={"grow"}>
                    <Link href={`/admin/events/${params.productId}/promote/${params.campaignId}`} className={"btn btn-primary"}><FaAngleDoubleLeft/> Back</Link>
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
    </div></>
}