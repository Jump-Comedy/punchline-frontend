"use client"
import {useCreateCampaignMutation, useGetProductQuery} from "../../../../../../store/apiSlice";
import {useSelector} from "react-redux";
import {selectAccount} from "../../../../../../store/account-slice";
import useTemplates from "../../../../../../hooks/templates";
import HtmlBuilder from "../../../../../../components/html-builder";
import React, {useEffect, useState} from "react";
import {Template} from "../../../../../../models/models";
import {HtmlExport} from "react-email-editor";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../../../../../utils/toast-options";
import {useRouter} from "next/navigation";
import PromoteEventsHeader from "../../../../../../components/promote-event-header";

export default function Page({params}: any) {
    const {data: product} = useGetProductQuery(params.productId)
    const account = useSelector(selectAccount)
    const {templates} = useTemplates("event-promo")
    const [editor, setEditor] = useState<any>()
    const [template, setTemplate] = useState<Template>()
    const [createCampaign] = useCreateCampaignMutation()
    const router = useRouter()

    const next = () => {
        // @ts-ignore
        editor.exportHtml(async (data: HtmlExport) => {
            const { design, html } = data;
            try {
                const campaign = await createCampaign({ accountId: account?.id, name: product?.title, editorContent: JSON.stringify(design), body: html, subscriberFilters: []}).unwrap()
                router.push(`/admin/events/${product?.id}/promote/${campaign.id}`)
            } catch (e: any) {
                toast.warning(e.data.error[0], toastOptions)
            }
            console.log(design)
        });
    }
    const onReady = (editor: any) => {
        setEditor(editor)
        if (templates && templates.length) {
            setTemplate(templates[0])
        }
    }

    useEffect(() => {
        if (!template) return
        loadTemplate(template)
    }, [template])

    const loadTemplate = (template: Template) => {
        if (editor) {
            editor.loadDesign(JSON.parse(template.editorContent))
        }
    }

    if (!product) return <div>Loading...</div>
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