"use client"
import {
    useCreateCampaignMutation,
    useGetProductQuery,
    useLazyGetCampaignQuery,
    useUpdateCampaignEmailContentMutation
} from "../../../../../../store/apiSlice";
import {useSelector} from "react-redux";
import {selectAccount} from "../../../../../../store/account-slice";
import useTemplates from "../../../../../../hooks/templates";
import HtmlBuilder from "../../../../../../components/html-builder";
import React, {useCallback, useEffect, useState} from "react";
import {Campaign, FilterStrategy, SendStrategy, Template} from "../../../../../../models/models";
import {HtmlExport} from "react-email-editor";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../../../../../utils/toast-options";
import {useRouter, useSearchParams} from "next/navigation";
import PromoteEventsHeader from "../../../../../../components/promote-event-header";
import {ReadonlyURLSearchParams} from "next/dist/client/components/navigation";
import CampaignSteps from "../../../../../../components/campaign-steps";
import Link from "next/link";
import {FaAngleDoubleLeft, FaAngleDoubleRight} from "react-icons/fa";
import {getVenueAddress} from "../../../../../../utils/venue";
import {makeSlugUrl} from "../../../../../../utils/slug";
import {getCondensedShowtimes} from "../../../../../../components/variant-info";

export default function Page({params}: any) {
    const {data: product} = useGetProductQuery(params.productId)
    const searchParams = useSearchParams() as ReadonlyURLSearchParams
    const campaignId = searchParams.get("campaignId")
    const account = useSelector(selectAccount)
    const {templates} = useTemplates("event-promo")
    const [editor, setEditor] = useState<any>()
    const [template, setTemplate] = useState<Template>()
    const [createCampaign] = useCreateCampaignMutation()
    const [updateCampaignEmailContent] = useUpdateCampaignEmailContentMutation()
    const [getCampaign] = useLazyGetCampaignQuery()
    const router = useRouter()
    const [campaign, setCampaign] = useState<Campaign>()

    const next = () => {
        // @ts-ignore
        editor.exportHtml(async (data: HtmlExport) => {
            const { design, html } = data;
            try {
                let campaign
                if (campaignId) {
                    campaign = await updateCampaignEmailContent({id: campaignId, body: html, editorContent: JSON.stringify(design)}).unwrap()
                } else {
                    campaign = await createCampaign({ productId: product?.id, accountId: account?.id, name: product?.title, editorContent: JSON.stringify(design), body: html,
                        filterStrategy: FilterStrategy.SEND_TO_ALL,
                        sendStrategy: SendStrategy.SEND_NOW,
                        schedule: {
                            payloads: [],
                        } , subscriberFilters: []}).unwrap()
                }
                router.push(`/admin/events/${product?.id}/promote/${campaign.id}`)
            } catch (e: any) {
                toast.warning(e.data.error[0], toastOptions)
            }
        });
    }
    const onReady = async (editor: any) => {
        setEditor(editor)
        if (campaign) {
            if (editor) {
                editor.loadDesign(JSON.parse(campaign.editorContent))
            }
        } else {
            if (templates && templates.length) {
                setTemplate(templates[0])
            } else {
                toast.warning("No campaign could be loaded as no template found.")
            }
        }
    }

    const loadTemplate = useCallback((template: Template) => {
        if (editor) {
            const editorContent = JSON.parse(template.editorContent)
            editorContent.body.values.backgroundColor = account?.brandColor1 ? account?.brandColor1 : '#fff';
            editor.loadDesign(editorContent)
        }
    }, [editor, account])

    useEffect(() => {
        if (template) {
            loadTemplate(template)
        }
        if (campaignId) {
            getCampaign(campaignId).then((result) => setCampaign(result.data))
        }
    }, [template, campaignId, getCampaign, loadTemplate])


    if (!product) return <div>Loading...</div>
    if (campaignId && !campaign) return <div>Loading Campaign...</div>
    return <div>
        <ToastContainer/>
        <PromoteEventsHeader product={product}/>
        <CampaignSteps step={2} skipDesignSelect={true}/>
        <div className={"flex gap-4 my-1 p-2 bg-gray-100 rounded-xl"}>
            <div className={"grow flex gap-x-4"}>
                <div className={"grow"}>
                    <Link href={`/admin/events`} className={"btn btn-primary"}><FaAngleDoubleLeft/> Back</Link>
                </div>
                <div className={"flex grow place-content-end"}>
                    <button onClick={() => next()} type={"button"} className={"btn btn-primary"}>Next <FaAngleDoubleRight/></button>
                </div>
            </div>
        </div>
                <HtmlBuilder options={ {

                    designTags: {
                        brandLogo: account?.logoImage ? account.logoImage : 'https://www.jumpcomedy.com/_next/image?url=https%3A%2F%2Fi.imgur.com%2FaQbAt4c.png&w=1080&q=75',
                        thumbnail: product.thumbnail as string,
                        title: product.title,
                        description: product.description as string,
                        venueName: product.venueArrangement.venue.name,
                        venueAddress: getVenueAddress(product.venueArrangement.venue),
                        permalink: `${makeSlugUrl(`e/${product.handle}`)}`,
                        showtime: getCondensedShowtimes(product)
                    }
                }  } onReady={onReady}/>
    </div>







}
