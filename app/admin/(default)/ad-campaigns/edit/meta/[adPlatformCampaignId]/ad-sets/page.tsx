"use client"
import {
    useCreateMetaAdMutation, useDeleteAdCreativeMutation, useDeleteMetaAdMutation,
    useGetAdPlatformCampaignQuery,
    useGetMetaCampaignAdSetsQuery,
    useLazyGetMetaAdCreativesQuery,
    useLazyGetMetaAdsInAdSetsQuery
} from "@store/adsSlice";
import {PageNameNew} from "@components/page-name-new";
import React, {useEffect, useState} from "react";
import LabelAndValue from "@components/label-and-value";
import AdsImageUploader from "@components/media/ad-image-uploader";
import {useToastErrorHandler} from "@hooks/toast-error-handler";
import TableActionHeader from "@components/tables/table-action-header";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import SmallThumbnail from "@components/small-thumbnail";
import EmptyListState from "@components/empty-list-state";
import {MetaAdPreview} from "@components/ad-campaigns/meta-ad-preview";
import {MetaAdCreativePreview} from "@components/ad-campaigns/meta-ad-creative-preview";
import ConfirmPromptButton from "@components/confirm-prompt-button";
import Link from "next/link";
import {MarketingTabs} from "@components/mailing-list-tabs";
import MetaTabs from "@components/ad-campaigns/meta-tabs";

export default function Page({params}: any) {

    const {data: adSets} = useGetMetaCampaignAdSetsQuery(Number(params.adPlatformCampaignId))
    const {data: adPlatformCampaign} = useGetAdPlatformCampaignQuery(Number(params.adPlatformCampaignId))
    const [getAds] = useLazyGetMetaAdsInAdSetsQuery()
    const [ads, setAds] = useState<any>({data: []})
    const [previewAdId, setPreviewAdId] = useState<number>()
    const [deleteMetaAd] = useDeleteMetaAdMutation()
    const [renderAds, setRenderAds] = useState(0)
    const [adSet, setAdSet] = useState<any>()

    useEffect(() => {
        if (!adSets || !adSets.data.length) return
        setAdSet(adSets.data[0])
    }, [adSets])

    useEffect(() => {
        if (!adSet || !adPlatformCampaign) return
        getAds({ ad_platform_campaign_id: adPlatformCampaign.id, meta_ad_set_id: adSet.id}).then(r => setAds(r.data))

    }, [adSet, adPlatformCampaign, renderAds]);


    if (!adPlatformCampaign || !adSets) return <div>Loading...</div>
    return <div>
        <MetaTabs activeId={"ad-sets"} metaAdSetId={adSet ? adSet.id : undefined} adPlatformCampaignId={Number(params.adPlatformCampaignId)}/>
        <PageNameNew title={"Create Ads"}/>

        {adSets.data.length === 0 && <div>No ad sets exist. <Link className={"link"} href={`/admin/ad-campaigns/edit/meta/${params.adPlatformCampaignId}/targeting`}>Create one</Link>.</div>}
        {adSet && <div className="flex gap-4 bg-gray-100 rounded-xl p-4 w-fit">
            <div className={"flex flex-col gap-4"}>
                <LabelAndValue label={"Billing Event"}>{adSet.billing_event}</LabelAndValue>
                <LabelAndValue label={"Daily Budget"}>{adSet.daily_budget}</LabelAndValue>
                <LabelAndValue label={"Status"}>{adSet.status}</LabelAndValue>
            </div>
            <div className={"flex flex-col gap-4"}>
                <LabelAndValue label={"Cities"}>{adSet.targeting.geo_locations?.cities?.map( (c: any) => `${c.name}, ${c.country}`)}</LabelAndValue>
                <LabelAndValue label={"Platforms"}>{adSet.targeting.publisher_platforms.join(", ")}</LabelAndValue>
            </div>
        </div>}
        <TableActionHeader title={"Ads"}
                           description={"These are the ads created for this ad set."}/>
        {ads.data.length !== 0 ? <TableWrapper>
            <thead className="bg-gray-50">
            <tr>
                <TableColumn heading={true}>Name</TableColumn>
                <TableColumn heading={true}>Status</TableColumn>
                <TableColumn heading={true}>Preview</TableColumn>
                <TableColumn heading={true}>Delete</TableColumn>
            </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
            {ads.data.map((ad: any) => <tr key={ad.id}>
                <TableColumn>
                    {ad.name}
                </TableColumn>
                <TableColumn>
                    {ad.status}
                </TableColumn>
                <TableColumn>
                    <button onClick={() => setPreviewAdId(ad.id)}
                            className={"btn btn-xs btn-accent"}>Preview</button>
                </TableColumn>
                <TableColumn>
                    <ConfirmPromptButton classNames={"btn btn-xs btn-warning"} buttonLabel={"Delete"} onConfirm={useToastErrorHandler( async () => {
                        await deleteMetaAd({meta_ad_id: ad.id, ad_platform_account_id: adPlatformCampaign.ad_platform_account.id}).unwrap()
                        setRenderAds(r => r + 1)
                    }, "Deleted successfully")}/>
                </TableColumn>

            </tr>)}
            </tbody>
        </TableWrapper> : <EmptyListState list={ads.data} message={"No ads published"}/>}


        {previewAdId && <dialog className={`modal ${previewAdId ? 'modal-open' : ''}`}>
            <div className="modal-box max-w-xl h-fit">
                <div className={"flex justify-center gap-x-2 mb-2"}>
                    <button className={"btn"} type={"button"} onClick={() => setPreviewAdId(undefined)}>Close</button>
                </div>

                <MetaAdPreview metaAdId={previewAdId} adPlatformAccountId={adPlatformCampaign.ad_platform_account.id}/>
            </div>
        </dialog>}


    </div>
}
