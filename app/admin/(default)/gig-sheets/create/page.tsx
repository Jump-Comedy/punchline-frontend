"use client"
import TemplateFormFields, {TemplateValues} from "../../../../../components/template-form-fields";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../../../../utils/toast-options";
import {FormModes} from "../../../../../models/models";
import {PageName} from "../../../../../components/page-name";
import * as React from "react";
import {GigSheetFormFieldsPreamble} from "../../../../../components/gig-sheet-form-fields-preamble";
import {useCreateTemplateMutation} from "../../../../../store/apiSlice";


export default function Page() {
    const [createTemplate] = useCreateTemplateMutation()

    const addGigSheetTemplateHandler = async (values: TemplateValues) => {
        try {
            await createTemplate( {...values, type: 'gig-sheet'}).unwrap()
            toast.success("Successfully created gig sheet", toastOptions)
        } catch (e: any) {
            toast.warning("Could not create gig sheet", toastOptions)
        }
    }

    return <>
        <PageName title={"Create Gig Sheet"}/>
        <GigSheetFormFieldsPreamble/>
        <TemplateFormFields mode={FormModes.CREATE} initialValues={ {type: 'gig-sheet', name: '', text: '', accountId: ''} }
                            onSubmit={addGigSheetTemplateHandler}
                            submitButtonText={"Add"}/><ToastContainer/>
    </>
}