"use client"
import React, {useEffect, useState} from 'react';

import {HtmlExport} from 'react-email-editor';
import {useRouter, useSearchParams} from "next/navigation";
import {ReadonlyURLSearchParams} from "next/dist/client/components/navigation";
import {
    useCreateCampaignMutation,
    useCreateTemplateMutation,
    useLazyGetCampaignQuery,
    useLazyGetTemplateQuery,
    useUpdateCampaignEmailContentMutation
} from "../../../../../../store/apiSlice";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../../../../../utils/toast-options";
import TemplateFormFields2, {TemplateValues} from "../../../../../../components/template-form-fields2";
import {Campaign, FilterStrategy, SendStrategy, Template} from "../../../../../../models/models";
import CampaignSteps from "../../../../../../components/campaign-steps";
import {FaAngleDoubleRight} from "react-icons/fa";
import HtmlBuilder from "../../../../../../components/html-builder";
import {useSelector} from "react-redux";
import {selectAccount} from "../../../../../../store/account-slice";
import {useApp} from "@pixi/react";
import {useAppDispatch} from "../../../../../../store/store";
import {setIsLoading} from "../../../../../../store/site-slice";


export default function Page() {
    const [createTemplate] = useCreateTemplateMutation()
    const [getCampaign] = useLazyGetCampaignQuery()
    const [getTemplate2] = useLazyGetTemplateQuery()
    const [createCampaign] = useCreateCampaignMutation()
    const [updateCampaignEmailContent] = useUpdateCampaignEmailContentMutation()
    const [editor, setEditor] = useState()
    const account = useSelector(selectAccount)
    const dispatch = useAppDispatch()
    const router = useRouter()

    const searchParams = useSearchParams() as ReadonlyURLSearchParams
    const templateId = searchParams.get("templateId")
    const campaignId = searchParams.get("campaignId")
    const [showSaveModal, setShowSaveModal] = useState(false)
    const [template, setTemplate] = useState<Template>()
    const [campaign, setCampaign] = useState<Campaign>()

    const saveAsTemplate = async (values: TemplateValues) => {
        try {
            // @ts-ignore
            editor.exportHtml(async (data: HtmlExport) => {
                const { design, html } = data;
                values.text = html
                values.editorContent = JSON.stringify(design)
                try {
                    const t = await createTemplate( {...values, type: 'campaign-template'}).unwrap()
                    setShowSaveModal(false)
                    toast.success("Successfully saved the current design as a template. You can access these templates under 'Templates' and use them to start new campaigns. Any further changes to this design will not be saved in the template (unless you hit Save Template again).",
                        {...toastOptions, autoClose: 10000, closeButton: true})
                } catch (e: any) {
                    toast.warning(e.data.error[0], toastOptions)
                }
            });
        } catch (e: any) {
            toast.warning(e.data.error[0], toastOptions)
        }
    };

    useEffect(() => {
        dispatch(setIsLoading(true))
    }, [dispatch]);


    const next = async () => {
        if (!campaignId) {
            // @ts-ignore
            editor.exportHtml(async (data: HtmlExport) => {
                const {design, html} = data;
                const result = await createCampaign({
                    filterStrategy: FilterStrategy.SEND_TO_ALL,
                    sendStrategy: SendStrategy.SEND_NOW,
                    accountId: account?.id, editorContent: JSON.stringify(design), body: html, subscriberFilters: [], schedule: {
                        payloads: []
                    }}).unwrap()
                router.push(`/admin/marketing/campaigns/${result.id}?cache=${Math.random()}`)
            });
        } else {
            // @ts-ignore
            editor.exportHtml(async (data: HtmlExport) => {
                const {design, html} = data;
                const result = await updateCampaignEmailContent({id: campaignId, editorContent: JSON.stringify(design), body: html}).unwrap()
                router.push(`/admin/marketing/campaigns/${result.id}?cache=${Math.random()}`)
            });
        }
    }

    const onReady = async (editor: any) => {
        setEditor(editor)
        if (templateId && !template) {
            try {
                const t = await getTemplate2(templateId).unwrap()
                setTemplate(t)
                // @ts-ignore
                editor.loadDesign(JSON.parse(t.editorContent))

            } catch (e: any) {
                toast.warning("Problem creating campaign ", toastOptions)
            }
        }
        if (campaignId && !campaign) {
            try {
                const c = await getCampaign(campaignId).unwrap()
                setCampaign(c)
                // @ts-ignore
                editor.loadDesign(JSON.parse(c.editorContent))

            } catch (e: any) {
                toast.warning("Problem updating campaign ", toastOptions)
            }
        }
        dispatch(setIsLoading(false))

    };

    return (
        <div>
            <CampaignSteps step={2}/>

            <div className={"flex gap-4 my-1 p-2 bg-gray-200 rounded-xl"}>
                <div className={"grow flex gap-x-4 place-content-end"}>
                    <button className={"btn btn-ghost"} onClick={() => setShowSaveModal(true)}>
                        Save as Template
                    </button>
                    <button className={"btn btn-primary"} onClick={next}>Next <FaAngleDoubleRight/> </button></div>
            </div>

            <HtmlBuilder onReady={onReady}/>



            <ToastContainer/>


            <dialog className={`modal ${showSaveModal ? 'modal-open' : ''}`}>
                <div className="modal-box">
                    <h3 className="font-bold text-lg">Save Template</h3>
                    <p>This will save the design exactly as it is at this moment as a template. You can later use this template
                    to create campaigns.</p>
                    <TemplateFormFields2
                        initialValues={ {text: '', name: '', accountId: '', type: 'campaign-template'} }
                        onSubmit={saveAsTemplate} onClose={ () => setShowSaveModal(false) } />
                </div>
            </dialog>

        </div>
    );
};

