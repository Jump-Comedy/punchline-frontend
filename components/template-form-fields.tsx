"use client"
import * as React from "react";
import {useState} from "react";
import {useGetAccountsQuery} from "../store/apiSlice";
import {FormModes} from "../models/models";
import {Form, Formik} from "formik";
import {TextInput} from "./forms/text-input";
import {SelectInput} from "./forms/select-input";
import {HtmlExport} from 'react-email-editor';
import HtmlBuilder from "./html-builder";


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
    editorContent?: string

}



export default function TemplateFormFields({mode, onSubmit, initialValues, submitButtonText}: TemplateSheetFormFieldsProps) {
    const {data: accounts} = useGetAccountsQuery()
    const [editor, setEditor] = useState()

    const onReady = async (editor: any) => {
        setEditor(editor)
        if (initialValues.editorContent) {
                // @ts-ignore
                editor.loadDesign(JSON.parse(initialValues.editorContent))
        }
    };
    const submit = async (values: TemplateValues) => {
        // @ts-ignore
        editor.exportHtml(async (data: HtmlExport) => {
            const {design, html} = data;
            values.text = html
            values.editorContent = JSON.stringify(design)
            await onSubmit(values)
        });
    }

    if (!accounts) return <div>Loading...</div>
    return <>
        <Formik initialValues={ initialValues } onSubmit={() => console.log("no op")}>{props =>
                <Form className={"flex flex-col gap-y-6"}>
                    <TextInput name={"name"} label={"Name"}/>
                    {mode === FormModes.CREATE && <SelectInput label="Select an Account"
                                 name="accountId" optionDisplayField="name"
                                 optionValueField="id" defaultDisplay="Select an Account"
                                 options={accounts}/>}
                    <div>

                        <HtmlBuilder onReady={onReady}/>

                    </div>
                    <div className="modal-action">
                        <button type={"button"} onClick={() => submit(props.values)} className="btn btn-primary">{submitButtonText}</button>
                    </div>
                </Form>}
            </Formik></>
}