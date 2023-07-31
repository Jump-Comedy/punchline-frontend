"use client"
import {useGetCampaignQuery} from "../../../../../../../store/apiSlice";
import {FaCheckCircle} from "react-icons/fa";
import Link from "next/link";
import * as React from "react";
import CampaignSteps from "../../../../../../../components/campaign-steps";
import CampaignInfo from "../../../../../../../components/campaign-info";
import AutoResizableIframe from "../../../../../../../components/auto-resizable-iframe";

export default function Page({params}: any) {
    const {data: campaign} = useGetCampaignQuery(params.campaignId)


    if (!campaign) return <div>Loading...</div>
    return            <>
        <CampaignSteps step={5}/>

        <div className={"flex gap-4 my-1 p-2 bg-gray-200 rounded-xl"}>
            <div className={"grow flex gap-x-4 place-content-end"}>
                <Link className={"btn btn-primary"} href={"/admin/marketing/campaigns"}>Back to Campaign List</Link>
                <Link className={"btn btn-primary"} href={"/admin"}>Back to Admin</Link>
            </div>
        </div>

        <div className={"flex max-h-full mt-4 items-start justify-center"}>
            <div className={"grow text-center"}>
                <FaCheckCircle className={"text-green-600 h-full w-52 h-52 m-auto"}/>
                <div className={"text-xl p-4 font-bold"}>Campaign Successfully Sent</div>
                <div><CampaignInfo campaign={campaign}/></div>
            </div>
            <div className={"grow"}>
                <AutoResizableIframe srcDoc={campaign.body}/>
            </div>
        </div>




    </>

}