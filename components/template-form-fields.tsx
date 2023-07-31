"use client"
import * as React from "react";
import {useState} from "react";
import {useGetAccountsQuery} from "../store/apiSlice";
import {FormModes} from "../models/models";
import {Form, Formik} from "formik";
import {TextInput} from "./forms/text-input";
import {SelectInput} from "./forms/select-input";
import {OutputData} from '@editorjs/editorjs';
import dynamic from "next/dynamic";

const edjsHTML = require("editorjs-html");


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
    text: any

}

const EditorBlock = dynamic( () => import('./editor'), {
    ssr: false,
});


export default function TemplateFormFields({mode, onSubmit, initialValues, submitButtonText}: TemplateSheetFormFieldsProps) {
    const {data: accounts} = useGetAccountsQuery()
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
                                <EditorBlock data={JSON.parse(initialValues.text ? initialValues.text : "{}")} onChange={(d) => {
                                    props.setFieldValue("text", JSON.stringify(d))
                                    }
                                } holder="editorjs-container" />
                    </div>
                    <div className="modal-action">
                        <button className="btn btn-primary">{submitButtonText}</button>
                    </div>
                </Form>}
            </Formik></>
}