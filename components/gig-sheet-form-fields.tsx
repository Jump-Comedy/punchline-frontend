import * as React from "react";
import {useGetAccountsQuery} from "../store/apiSlice";
import {FormModes} from "../models/models";
import {Form, Formik} from "formik";
import {TextInput} from "./forms/text-input";
import {SelectInput} from "./forms/select-input";

type GigSheetFormFieldsProps = {
    initialValues: GigSheetValues
    onSubmit: (values: GigSheetValues) => void
    submitButtonText: string
    mode: FormModes
}

export type GigSheetValues = {
    id?: string
    type?: string
    accountId?: string
    name: string
    text: string

}

export default function GigSheetFormFields({mode, onSubmit, initialValues, submitButtonText}: GigSheetFormFieldsProps) {

    const {data: accounts} = useGetAccountsQuery()

    if (!accounts) return <div>Loading...</div>
    return <Formik initialValues={ initialValues } onSubmit={onSubmit}>
                <Form className={"flex flex-col gap-y-6"}>
                    <p>
                        Showtimes, comics, pay and call times will be fields that you can fill for each gig sheet.
                        The content below will be present in every gig sheet. Don&apos;t worry, you&apos;ll have a chance to preview
                        everything before sending anything.  The &apos;Name&apos; field is just for your reference, it doesn&apos;t get
                        sent to anyone.
                    </p>
                    <TextInput name={"name"} label={"Name"}/>
                    {mode === FormModes.CREATE && <SelectInput label="Select an Account"
                                 name="accountId" optionDisplayField="name"
                                 optionValueField="id" defaultDisplay="Select an Account"
                                 options={accounts}/>}
                    <TextInput textarea={true} name={"text"} label={"Content"}/>
                    <div className="modal-action">
                        <button className="btn btn-primary">{submitButtonText}</button>
                    </div>
                </Form>
            </Formik>
}