"use client"
import {Form, Formik} from "formik";
import {TextInput} from "./forms/text-input";
import Button from "./forms/button";
import * as React from "react";
import {FormModes} from "../models/models";
import {useGetAccountsQuery} from "../store/apiSlice";
import {SelectInput} from "./forms/select-input";
import {makeSlugUrl} from "../utils/slug";
import {useEffect} from "react";
import SingleImageUploadAndDisplay from "./linktree/single-image-upload-and-display";

type CategoryValues = {
    accountId: string
    name: string
    handle: string
    description: string
    thumbnail: string
}
type CategoryFormFieldsProps = {
    initialValues: CategoryValues
    onSubmit: (values: any) => void
    onClose: () => void
    submitButtonText: string
    mode: FormModes
}
export default function CategoryFormFields({initialValues, onSubmit, onClose, submitButtonText, mode}: CategoryFormFieldsProps) {

    const {data: accounts} = useGetAccountsQuery()
    useEffect(() => {
        if (accounts && accounts.length === 1) {
            initialValues.accountId = accounts[0].id
        }
    }, [accounts, initialValues])
    if (!accounts) return <div>Loading...</div>
    return <Formik enableReinitialize={true} initialValues={initialValues}
                   onSubmit={onSubmit}>{props =>
        <Form>
            <div className="mt-2 flex flex-col gap-y-4">
                <TextInput label={"Collection Name"} name={"name"}/>
                <div><TextInput label={"URL Suffix"} name={"handle"}/>
                    <p className="text-sm text-gray-500">{makeSlugUrl(props.values.handle)}</p></div>
                <TextInput textarea={true} name={"description"}/>
                {mode == FormModes.CREATE && accounts && accounts.length > 1 && <SelectInput label={"Account"} name={"accountId"} options={accounts} defaultDisplay={'Select Account'} defaultDisplayValue={''} optionDisplayField={"name"} optionValueField={"id"}/>}
            </div>
            <SingleImageUploadAndDisplay name={"thumbnail"} formProps={props} display={"rectangle"}/>
            <div className="modal-action">
                <button type="submit" className={"btn btn-primary"}>
                    {submitButtonText}
                </button>
                <button
                    onClick={onClose}
                    type="button"
                    className="btn btn-ghost">Cancel
                </button>
            </div>
        </Form>}</Formik>
}
