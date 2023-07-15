"use client"
import {useCreateGigSheetMutation} from "../../../../../store/apiSlice";
import GigSheetFormFields, {GigSheetValues} from "../../../../../components/gig-sheet-form-fields";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../../../../utils/toast-options";
import {FormModes} from "../../../../../models/models";
import {PageName} from "../../../../../components/page-name";
import * as React from "react";


export default function Page() {
    const [createGigSheet] = useCreateGigSheetMutation()

    const addGigSheetTemplateHandler = async (values: GigSheetValues) => {
        try {
            await createGigSheet( {...values, type: 'gig-sheet'}).unwrap()
            toast.success("Successfully created gig sheet", toastOptions)
        } catch (e: any) {
            toast.warning("Could not create gig sheet", toastOptions)
        }
    }

    return <>
        <PageName title={"Create Gig Sheet"}/>
        <GigSheetFormFields mode={FormModes.CREATE} initialValues={ {type: 'gig-sheet', name: '', text: '', accountId: ''} }
                                 onSubmit={addGigSheetTemplateHandler}
                                 submitButtonText={"Add"}/><ToastContainer/>
    </>
}