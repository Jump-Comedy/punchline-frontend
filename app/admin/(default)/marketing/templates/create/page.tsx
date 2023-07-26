"use client"
import {useCreateGigSheetMutation} from "../../../../../../store/apiSlice";
import TemplateFormFields, {TemplateValues} from "../../../../../../components/template-form-fields";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../../../../../utils/toast-options";
import {FormModes} from "../../../../../../models/models";
import {PageName} from "../../../../../../components/page-name";
import * as React from "react";
import {CampaignTemplatePreamble} from "../../../../../../components/campaign-template-preamble";
import {MarketingTabs} from "../../../../../../components/mailing-list-tabs";


export default function Page() {
    const [createGigSheet] = useCreateGigSheetMutation()

    const addTemplateHandler = async (values: TemplateValues) => {
        try {
            await createGigSheet( {...values, type: 'campaign-template'}).unwrap()
            toast.success("Successfully created template", toastOptions)
        } catch (e: any) {
            toast.warning(e.data.error[0], toastOptions)
        }
    }

    return <>
        <MarketingTabs activeId={"templates"}/>
        <PageName title={"Create Template"}/>
        <CampaignTemplatePreamble/>
        <TemplateFormFields mode={FormModes.CREATE} initialValues={ {type: 'campaign-template', name: '', text: '', accountId: ''} }
                            onSubmit={addTemplateHandler}
                            submitButtonText={"Add"}/><ToastContainer/>
    </>
}