"use client"
import {useSelector} from "react-redux";
import {selectMetaCreateAdSetState} from "@store/meta-create-ad-set-slice";
import {PageNameNew} from "@components/page-name-new";
import React from "react";
import {useToastErrorHandler} from "@hooks/toast-error-handler";
import {useRouter} from "next/navigation";
import {useCreateMetaCampaignMutation} from "@store/adsSlice";
import {ToastContainer} from "react-toastify";
import LabelAndValue from "@components/label-and-value";

export default function Page({params}: any) {
    const metaCreateAdSetState = useSelector(selectMetaCreateAdSetState)
    const router = useRouter()
    const [createMetaCampaign] = useCreateMetaCampaignMutation()

    const createAdSet = useToastErrorHandler(async () => {
        const adPlatformCampaignId = (await createMetaCampaign(metaCreateAdSetState).unwrap())
        router.push(`/admin/ad-campaigns/edit/meta/${adPlatformCampaignId}/ad-sets`)
    }, "Created")
    if (!metaCreateAdSetState) return <div>Loading...</div>
    return <div>
        <ToastContainer/>
        <PageNameNew title={"Review Campaign Details"}/>

        <div className={"flex flex-col gap-y-3"}>

            <LabelAndValue label={"Name"}>{metaCreateAdSetState.name}</LabelAndValue>
            <LabelAndValue label={"Objective"}>{metaCreateAdSetState.campaign_objective}</LabelAndValue>
            {metaCreateAdSetState.campaign_objective === "OUTCOME_SALES" && <LabelAndValue label={"Pixel ID"}>{metaCreateAdSetState.pixel_id}</LabelAndValue>}
            <LabelAndValue label={"Country"}>{metaCreateAdSetState.country}</LabelAndValue>
            <LabelAndValue label={"Cities"}>{metaCreateAdSetState.cities.map(c => c.name)}</LabelAndValue>
            {metaCreateAdSetState.radius && <LabelAndValue label={"Radius"}>{metaCreateAdSetState.radius} (miles)</LabelAndValue>}
            <LabelAndValue label={"Budget Type"}>{metaCreateAdSetState.budget_type}</LabelAndValue>
            <LabelAndValue label={"Budget Amount"}>{metaCreateAdSetState.budget_amount}</LabelAndValue>
            <LabelAndValue label={"Bid Amount"}>{metaCreateAdSetState.bid_amount}</LabelAndValue>
            <LabelAndValue label={"Platforms"}>{metaCreateAdSetState.platform_ids.join(", ")}</LabelAndValue>
            <LabelAndValue label={"Custom Audience"}>{metaCreateAdSetState.custom_audience_ids}</LabelAndValue>
            <LabelAndValue label={"Start Time"}>{metaCreateAdSetState.start_time}</LabelAndValue>
            <LabelAndValue label={"End Time"}>{metaCreateAdSetState.end_time}</LabelAndValue>

        </div>

        <div className={"flex justify-center gap-x-4"}>
            <button onClick={() => {
                router.push(`/admin/ad-campaigns/create/meta/${params.adPlatformAccountId}/details`)

            }} type={"button"} className={"btn btn-primary"}>Back</button>
            <button onClick={() => createAdSet()} type={"button"} className={"btn btn-primary"}>Create Ad Set</button>
        </div>

    </div>
}
