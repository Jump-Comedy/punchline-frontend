"use client"
import TableActionHeader from "@components/tables/table-action-header";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import SmallThumbnail from "@components/small-thumbnail";
import ConfirmPromptButton from "@components/confirm-prompt-button";
import {useToastErrorHandler} from "@hooks/toast-error-handler";
import React, {useEffect, useState} from "react";
import {
    useCreateMetaAdMutation,
    useDeleteAdCreativeMutation,
    useGetAdPlatformCampaignQuery,
    useLazyGetMetaAdCreativesQuery
} from "@store/adsSlice";
import {MetaAdCreativePreview} from "@components/ad-campaigns/meta-ad-creative-preview";
import AdsImageUploader from "@components/media/ad-image-uploader";
import {PageNameNew} from "@components/page-name-new";
import MetaTabs from "@components/ad-campaigns/meta-tabs";

export default function Page({params}: any) {
    const {data: adPlatformCampaign} = useGetAdPlatformCampaignQuery(Number(params.adPlatformCampaignId))
    const [createMetaAd] = useCreateMetaAdMutation()
    const [deleteAdCreative] = useDeleteAdCreativeMutation()
    const [showImageUploader, setShowImageUploader] = useState<any>()
    const [previewAdCreativeId, setPreviewAdCreativeId] = useState<number>()
    const [adSet, setAdSet] = useState<any>()
    const [getAdCreatives] = useLazyGetMetaAdCreativesQuery()
    const [render, setRender] = useState(0)
    const [adCreatives, setAdCreatives] = useState<any>()

    useEffect(() => {
        if (!adPlatformCampaign) return
        getAdCreatives(adPlatformCampaign.ad_platform_account.id).then(r => setAdCreatives(r.data))

    }, [adPlatformCampaign, render]);

    const createAd = useToastErrorHandler(async (meta_ad_creative_id: number) => {
        await createMetaAd({
            ad_platform_campaign_id: params.adPlatformCampaignId,
            meta_ad_set_id: adSet.id,
            meta_ad_creative_id: meta_ad_creative_id
        }).unwrap()
    }, "Ad Created Successfully")

    if (!adPlatformCampaign || !adCreatives) return <div>Loading...</div>
    return <>

        <MetaTabs activeId={"ad-creative"} metaAdSetId={Number(params.metaAdSetId)} adPlatformCampaignId={Number(params.adPlatformCampaignId)}/>

        <PageNameNew title={"Create Ad / Ad Creatives"}/>

        <TableActionHeader title={"Ad Creatives"}
                           onClick={() => setShowImageUploader(true)}
                           linkText={"Add New Add Creative"}
                           description={"Ads can be created from selecting an Ad Creative"}/>
        <TableWrapper>
            <thead className="bg-gray-50">
            <tr>
                <td></td>
                <TableColumn heading={true}>Name</TableColumn>
                <TableColumn heading={true}>Preview</TableColumn>
                <TableColumn heading={true}>Create Ad</TableColumn>
                <TableColumn heading={true}>ID</TableColumn>
                <TableColumn heading={true}>Delete</TableColumn>
            </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
            {adCreatives.data.map((ac: any) => <tr key={ac.id}>
                <TableColumn>
                    <SmallThumbnail title={ac.name} url={ac.thumbnail_url}/>
                </TableColumn>
                <TableColumn>
                    {ac.name}
                </TableColumn>
                <TableColumn>
                    <button className={"btn btn-xs btn-accent"} onClick={() => setPreviewAdCreativeId(ac.id)}>Preview</button>
                </TableColumn>
                <TableColumn>
                    <button className={"btn btn-xs btn-accent"} onClick={() => createAd(ac.id)}>Use to Create Ad</button>
                </TableColumn>
                <TableColumn>
                    {ac.id}
                </TableColumn>
                <TableColumn>
                    <ConfirmPromptButton classNames={"btn btn-xs btn-warning"} buttonLabel={"Delete"} onConfirm={useToastErrorHandler( async () => {
                        await deleteAdCreative({meta_ad_creative_id: ac.id, ad_platform_account_id: adPlatformCampaign.ad_platform_account.id}).unwrap()
                        setRender(r => r + 1)
                    }, "Deleted successfully")}/>
                </TableColumn>
            </tr>)}
            </tbody>
        </TableWrapper>

        {previewAdCreativeId && <dialog className={`modal ${previewAdCreativeId ? 'modal-open' : ''}`}>
            <div className="modal-box max-w-xl h-fit">
                <div className={"flex justify-center gap-x-2 mb-2"}>
                    <button className={"btn"} type={"button"} onClick={() => setPreviewAdCreativeId(undefined)}>Close</button>
                </div>

                <MetaAdCreativePreview metaAdCreativeId={previewAdCreativeId} adPlatformAccountId={adPlatformCampaign.ad_platform_account.id}/>
            </div>
        </dialog>}

        {showImageUploader && <dialog className={`modal ${showImageUploader ? 'modal-open' : ''}`}>
            <div className="modal-box max-w-2xl h-fit">
                <AdsImageUploader onClose={() => setShowImageUploader(false)} onCreate={(adCreative) => {
                    setRender(r => r + 1)
                }} adPlatformAccountId={adPlatformCampaign.ad_platform_account.id}/>
            </div>
        </dialog>}

    </>
}
