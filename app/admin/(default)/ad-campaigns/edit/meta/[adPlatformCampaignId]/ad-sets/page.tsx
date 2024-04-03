"use client"
import {
    useCreateMetaAdMutation,
    useGetAdPlatformCampaignQuery, useGetMetaAdPreviewQuery,
    useGetMetaCampaignAdSetsQuery,
    useLazyGetMetaAdCreativesQuery,
    useLazyGetMetaAdsInAdSetsQuery
} from "@store/adsSlice";
import {PageNameNew} from "@components/page-name-new";
import React, {useEffect, useState} from "react";
import LabelAndValue from "@components/label-and-value";
import MetaAdCreative from "@components/media/meta-ad-creative";
import AdsImageUploader from "@components/media/ad-image-uploader";
import {useToastErrorHandler} from "@hooks/toast-error-handler";

const metaAdFormats = [
    { name: "Mobile", format: "MOBILE_FEED_STANDARD" },
    { name: "Desktop", format: "DESKTOP_FEED_STANDARD" },
    { name: "Instagram", format: "INSTAGRAM_STANDARD" },
]
function MetaAd({ad, adPlatformCampaignId}: {ad: any, adPlatformCampaignId: number}) {
    const [adFormat, setAdFormat] = useState("DESKTOP_FEED_STANDARD")
    const {data: preview, refetch} = useGetMetaAdPreviewQuery({
        meta_ad_id: ad.id,
        ad_format: adFormat,
        ad_platform_campaign_id: adPlatformCampaignId
    })

    useEffect(() => {
        refetch()
    }, [adFormat]);

    if (!preview) return <div>Loading...</div>
    return <div className={"flex flex-col gap-2 border b-2 p-2 rounded-xl"}>
        <div className={"flex justify-center gap-2"}>
            {metaAdFormats.map(format => <button key={format.format} className={`btn btn-xs ${adFormat === format.format ? 'btn-active' : ''}`} onClick={() => setAdFormat(format.format)}>
                {format.name}
            </button>)}
        </div>
        <div className={"p-2"} dangerouslySetInnerHTML={{ __html: preview.data[0].body }} />
    </div>


}
export default function Page({params}: any) {

    const {data: adSets} = useGetMetaCampaignAdSetsQuery(Number(params.adPlatformCampaignId))
    const [adSet, setAdSet] = useState<any>()
    const {data: adPlatformCampaign} = useGetAdPlatformCampaignQuery(Number(params.adPlatformCampaignId))
    const [getAdCreatives] = useLazyGetMetaAdCreativesQuery()
    const [getAds] = useLazyGetMetaAdsInAdSetsQuery()
    const [ads, setAds] = useState<any>()
    const [adCreatives, setAdCreatives] = useState<any>()
    const [showImageUploader, setShowImageUploader] = useState<any>()
    const [render, setRender] = useState(0)
    const [createMetaAd] = useCreateMetaAdMutation()
    const [renderAds, setRenderAds] = useState(0)
    const createAd = useToastErrorHandler(async (meta_ad_creative_id: number) => {
        await createMetaAd({
            ad_platform_campaign_id: params.adPlatformCampaignId,
            meta_ad_set_id: adSet.id,
            meta_ad_creative_id: meta_ad_creative_id
        }).unwrap()
        setRenderAds(r => r + 1)
    }, "Ad Created Successfully")

    useEffect(() => {
        if (!adPlatformCampaign) return
        getAdCreatives(adPlatformCampaign.ad_platform_account.id).then(r => setAdCreatives(r.data))

    }, [adPlatformCampaign, render]);

    useEffect(() => {
        if (!adSets || !adSets.data.length) return
        setAdSet(adSets.data[0])
    }, [adSets])

    useEffect(() => {
        if (!adSet || !adPlatformCampaign) return
        getAds({ ad_platform_campaign_id: adPlatformCampaign.id, meta_ad_set_id: adSet.id}).then(r => setAds(r.data))

    }, [adSet, adPlatformCampaign, renderAds]);


    if (!adSet || !adCreatives || !adPlatformCampaign || !ads) return <div>Loading...</div>
    return <div>
        <PageNameNew title={"Create Ads"}/>
        <div className="flex gap-4 bg-gray-100 rounded-xl p-4 w-fit">
            <div className={"flex flex-col gap-4"}>
                <LabelAndValue label={"Billing Event"}>{adSet.billing_event}</LabelAndValue>
                <LabelAndValue label={"Daily Budget"}>{adSet.daily_budget}</LabelAndValue>
            </div>
            <div className={"flex flex-col gap-4"}>
                <LabelAndValue label={"Cities"}>{adSet.targeting.geo_locations.cities.map( (c: any) => `${c.name}, ${c.country}`)}</LabelAndValue>
                <LabelAndValue label={"Platforms"}>{adSet.targeting.publisher_platforms.join(", ")}</LabelAndValue>
            </div>
        </div>

        <h2 className={"text-2xl font-bold"}>Ads</h2>
        <div className={"grid grid-cols-2 gap-4"}>
            {ads.data.map( (ad: any) => <MetaAd key={ad.id} adPlatformCampaignId={params.adPlatformCampaignId} ad={ad}/>)}
        </div>

        <h2 className={"text-2xl font-bold"}>Creative </h2>
        <div className={"gap-x-2 grid grid-cols-5 gap-2"}>
            <div className={"flex p-2 bg-gray-100 rounded-xl items-center justify-center"}>
                <button onClick={() => setShowImageUploader(true)} className={"btn btn-lg btn-accent"}>Make New</button>
            </div>
            {adCreatives.data.map((ac: any) => <div className={"flex flex-col p-2 bg-gray-100 rounded-xl"} key={ac.id}>
                <MetaAdCreative adCreative={ac}/>
                <div className={"flex gap-x-2"}>
                    <button className={"btn btn-xs btn-accent"} onClick={() => createAd(ac.id)}>Use to Create Ad</button>
                    <button className={"btn btn-xs btn-accent"}>Edit</button>
                </div>
            </div>)}
        </div>

        {showImageUploader && <dialog className={`modal ${showImageUploader ? 'modal-open' : ''}`}>
            <div className="modal-box">
                <AdsImageUploader onClose={() => setShowImageUploader(false)} onCreate={(adCreative) => {
                    setRender(r => r + 1)
                }} adPlatformAccountId={adPlatformCampaign.ad_platform_account.id}/>
            </div>
        </dialog>}
    </div>
}
