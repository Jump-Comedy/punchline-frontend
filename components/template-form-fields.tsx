"use client"
import * as React from "react";
import {useGetAccountsQuery} from "../store/apiSlice";
import {FormModes} from "../models/models";
import {Form, Formik} from "formik";
import {TextInput} from "./forms/text-input";
import {SelectInput} from "./forms/select-input";
import {useState} from "react";

type TemplateSheetFormFieldsProps = {
    initialValues: TemplateValues
    onSubmit: (values: TemplateValues) => void
    submitButtonText: string
    mode: FormModes
}

export type TemplateValues = {
    id?: string
    type?: string
    accountId?: string
    name: string
    text: string

}

export default function TemplateFormFields({mode, onSubmit, initialValues, submitButtonText}: TemplateSheetFormFieldsProps) {
    const {data: accounts} = useGetAccountsQuery()
    const [preview, setPreview] = useState(false)
    if (!accounts) return <div>Loading...</div>
    return <>
        <Formik initialValues={ initialValues } onSubmit={onSubmit}>{props =>
                <Form className={"flex flex-col gap-y-6"}>
                    <TextInput name={"name"} label={"Name"}/>
                    {mode === FormModes.CREATE && <SelectInput label="Select an Account"
                                 name="accountId" optionDisplayField="name"
                                 optionValueField="id" defaultDisplay="Select an Account"
                                 options={accounts}/>}
                    <div>
                        {preview ?
                            <div className={"flex flex-col gap-y-4"}>
                                <div><button type={"button"} onClick={() => setPreview(false)} className={"btn btn-secondary btn-sm"}>Edit HTML</button></div>
                                <iframe className={"h-96"} srcDoc={ props.values.text }/>
                            </div> :
                            <div className={"flex flex-col gap-y-4"}>
                                <div><button type={"button"} onClick={() => setPreview(true)} className={"btn btn-secondary btn-sm"}>Show Preview</button></div>
                                <TextInput rows={25} textarea={true} name={"text"} label="Template Content"/>
                            </div>
                            }
                    </div>
                    <div className="modal-action">
                        <button className="btn btn-primary">{submitButtonText}</button>
                    </div>
                </Form>}
            </Formik></>
}