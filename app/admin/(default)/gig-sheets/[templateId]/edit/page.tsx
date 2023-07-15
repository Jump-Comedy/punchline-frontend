"use client"
import {useGetTemplateQuery, useUpdateGigSheetMutation} from "../../../../../../store/apiSlice";
import GigSheetFormFields, {GigSheetValues} from "../../../../../../components/gig-sheet-form-fields";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../../../../../utils/toast-options";
import {FormModes} from "../../../../../../models/models";
import {PageName} from "../../../../../../components/page-name";
import * as React from "react";

export default function Page({params}: any) {
    const [updateGigSheet] = useUpdateGigSheetMutation()
    const {data: template} = useGetTemplateQuery(params.templateId)

    const updateGigSheetTemplateHandler = async (values: GigSheetValues) => {
        try {
            await updateGigSheet( {...values, id: params.templateId, type: 'gig-sheet'}).unwrap()
            toast.success("Successfully update gig sheet", toastOptions)
        } catch (e: any) {
            toast.warning("Could not update gig sheet", toastOptions)
        }
    }

    if (!template) return <div>Loading...</div>
    return <>
        <PageName title={"Edit Gig Sheet"}/>
        <GigSheetFormFields mode={FormModes.UPDATE}
                                 initialValues={ {name: template.name, text: template.text} }
                                 onSubmit={updateGigSheetTemplateHandler}
                                 submitButtonText={"Update"}/><ToastContainer/>
    </>
}