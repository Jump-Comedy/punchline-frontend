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
import React, {useEffect, useState} from "react";
import {Campaign, SendStrategy, Template} from "../../../../../../models/models";
import {HtmlExport} from "react-email-editor";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../../../../../utils/toast-options";
import {useRouter, useSearchParams} from "next/navigation";
import PromoteEventsHeader from "../../../../../../components/promote-event-header";
import {ReadonlyURLSearchParams} from "next/dist/client/components/navigation";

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
                    campaign = await createCampaign({ productId: product?.id, accountId: account?.id, name: product?.title, editorContent: JSON.stringify(design), body: html, schedule: {
                            dates: [],
                            sendStrategy: SendStrategy.SEND_ONCE_NOW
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

    useEffect(() => {
        if (template) {
            loadTemplate(template)
        }
        if (campaignId) {
            getCampaign(campaignId).then((result) => setCampaign(result.data))
        }
    }, [template, campaignId])

    const loadTemplate = (template: Template) => {
        if (editor) {
            editor.loadDesign(JSON.parse(template.editorContent))
        }
    }

    if (!product) return <div>Loading...</div>
    if (campaignId && !campaign) return <div>Loading Campaign...</div>
    return <div>
        <ToastContainer/>
        <PromoteEventsHeader product={product}/>
        <button onClick={() => next()}>Save</button>
                <HtmlBuilder options={ {
                    designTags: {
                        thumbnail: product.thumbnail as string,
                        customer_name: 'arnold'
                    }
                }  } onReady={onReady}/>
    </div>







}