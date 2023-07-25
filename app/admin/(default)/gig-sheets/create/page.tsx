"use client"
import {useCreateGigSheetMutation} from "../../../../../store/apiSlice";
import TemplateFormFields, {TemplateValues} from "../../../../../components/template-form-fields";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../../../../utils/toast-options";
import {FormModes} from "../../../../../models/models";
import {PageName} from "../../../../../components/page-name";
import * as React from "react";
import {GigSheetFormFieldsPreamble} from "../../../../../components/gig-sheet-form-fields-preamble";


export default function Page() {
    const [createGigSheet] = useCreateGigSheetMutation()

    const addGigSheetTemplateHandler = async (values: TemplateValues) => {
        try {
            await createGigSheet( {...values, type: 'gig-sheet'}).unwrap()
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