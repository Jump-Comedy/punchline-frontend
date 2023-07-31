"use client"
import {useLazyGetTemplateQuery, useUpdateTemplateMutation} from "../../../../../../../store/apiSlice";
import TemplateFormFields, {TemplateValues} from "../../../../../../../components/template-form-fields";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../../../../../../utils/toast-options";
import {FormModes, Template} from "../../../../../../../models/models";
import {PageName} from "../../../../../../../components/page-name";
import * as React from "react";
import {useEffect, useState} from "react";
import {CampaignTemplatePreamble} from "../../../../../../../components/campaign-template-preamble";
import {MarketingTabs} from "../../../../../../../components/mailing-list-tabs";

export default function Page({params}: any) {
    const [updateTemplate] = useUpdateTemplateMutation()
    const [getTemplate] = useLazyGetTemplateQuery()
    const [template, setTemplate] = useState<Template>()
    useEffect(() => {
        const load = async () => {
            const t = await getTemplate(params.templateId).unwrap()
            setTemplate(t)
        }
        load()
    }, [params.templateId])
    const updateTemplateHandler = async (values: TemplateValues) => {
        try {
            await updateTemplate( {...values, id: params.templateId, type: 'campaign-template'}).unwrap()
            toast.success("Successfully updated template", toastOptions)
            window.location.replace("/admin/marketing/templates/")
        } catch (e: any) {
            toast.warning(e.data.error[0], toastOptions)
        }
    }

    if (!template) return <div>Loading...</div>
    return <>
        <MarketingTabs activeId={"templates"}/>
        <PageName title={"Edit Template"}/>
        <CampaignTemplatePreamble/>
        <TemplateFormFields mode={FormModes.UPDATE}
                            initialValues={ {name: template.name, editorContent: template.editorContent, text: template.text} }
                            onSubmit={updateTemplateHandler}
                            submitButtonText={"Update"}/><ToastContainer/>
    </>
}