"use client"
import CampaignSteps from "../../../../../../../components/campaign-steps";
import {
    useLazyGetCampaignQuery,
    useUpdateCampaignStatusMutation
} from "../../../../../../../store/apiSlice";
import * as React from "react";
import {toast} from "react-toastify";
import {toastOptions} from "../../../../../../../utils/toast-options";
import Link from "next/link";
import {FaAngleDoubleLeft} from "react-icons/all";
import {useRouter} from "next/navigation";
import IframeResizer from "iframe-resizer-react";
import iframeResizerScriptInjector from "../../../../../../../utils/iframe-resizer-script-injector";
import CampaignInfo from "../../../../../../../components/campaign-info";
import {useEffect, useState} from "react";
import {Campaign} from "../../../../../../../models/models";

export default function Page({params}: any) {
    const [updateCampaignStatus] = useUpdateCampaignStatusMutation()
    const [getCampaign] = useLazyGetCampaignQuery()
    const router = useRouter()
    const [campaign, setCampaign] = useState<Campaign>()

    useEffect(() => {
        const load = async () => {
            try {
                setCampaign(await getCampaign(params.campaignId).unwrap())
            } catch (e: any) {
                toast.warning("Could not load campaign ", toastOptions)
            }
        }
        if (params.campaignId) {
            load()
        }
    }, [])


    const publishCampaign = async () => {
        try {
            await updateCampaignStatus({id: params.campaignId as string, status: 'running'}).unwrap()
            router.push(`/admin/marketing/campaigns/${params.campaignId}/finished`)
        } catch (e: any) {
            toast.warning("Could not publish", toastOptions)
        }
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
                <button onClick={publishCampaign} className={"btn btn-primary"}>Publish</button>
            </div>
        </div>
        </div>

        <div className={"bg-gray-100 p-10 rounded-xl bordered mt-4"}>
            <div className={"flex gap-x-4 items-start"}>
                <div className="grow"><CampaignInfo campaign={campaign}/></div>
                <div className={"grow"}>
                    <IframeResizer checkOrigin={false} srcDoc={iframeResizerScriptInjector(campaign.body)} style={{ width: '1px', minWidth: '100%'}}/>
                </div>
            </div>
        </div>


    </div>


}