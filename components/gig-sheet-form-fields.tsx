"use client"
import * as React from "react";
import {useGetAccountsQuery} from "../store/apiSlice";
import {FormModes} from "../models/models";
import {Form, Formik} from "formik";
import {TextInput} from "./forms/text-input";
import {SelectInput} from "./forms/select-input";
import {useState} from "react";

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
    const [preview, setPreview] = useState(false)
    if (!accounts) return <div>Loading...</div>
    return <>
        <Formik initialValues={ initialValues } onSubmit={onSubmit}>{props =>
                <Form className={"flex flex-col gap-y-6"}>
                    <p>
                        <span className={"font-bold"}>Showtimes, comics, pay and call times</span> will be fields that you can fill for each gig sheet.
                        The content below will be present in every gig sheet. Don&apos;t worry, you&apos;ll have a chance to preview
                        everything before sending anything.  The &apos;Name&apos; field is just for your reference, it doesn&apos;t get
                        sent to anyone.
                    </p>
                    <p>
                        You can use variables in the content by surrounding them with curly braces, for example, putting <span className={"font-bold"}>&#123;&#123;myVariable&#125;&#125;</span> will
                            result in you being asked to replace <span className={"font-bold"}>myVariable</span> with custom text when generating the gig sheet for an event. Reserved variables
                        which you <span className={"font-bold text-red-500"}>cannot</span> use are <span className={"font-bold"}>showtime, comic, pay and callTimes</span>.
                    </p>
                    <p>
                        You can use HTML in the below content as well.
                    </p>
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