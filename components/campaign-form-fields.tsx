"use client"
import 'react-quill/dist/quill.snow.css';

import {Form, Formik} from "formik";
import {SelectInput} from "./forms/select-input";
import {TextInput} from "./forms/text-input";
import Button from "./forms/button";
import * as React from "react";
import {useGetAccountsQuery, useGetMailingListsQuery, useLazyGetCampaignHtmlPreviewQuery} from "../store/apiSlice";
import {useMemo, useState} from "react";
import dynamic from "next/dynamic";

export type CampaignValues = {
    id?: string
    name: string
    body: string
    listId: string
    replyToEmail: string
    fromEmailName: string
    subject: string
    accountId: string
}

type CampaignFormFieldsProps = {
    initialValues: CampaignValues
    onSubmit: (values: CampaignValues) => void
}

const toolbar= [
    ['bold', 'italic', 'underline', 'strike'],
    ['blockquote', 'code-block'],

    [{ 'color': [] }, { 'background': [] }],
    [{ 'font': [] }],
    [{ 'align': [] }],

    ['clean'],
    ['image'] //add image here
];
function imageHandler() {
    // @ts-ignore
    const range = this.quill.getSelection();
    const value = prompt('please copy paste the image url here.');
    if(value){
        // @ts-ignore
        this.quill.insertEmbed(range.index, 'image', value, "user");
    }
}
export default function CampaignFormFields({initialValues, onSubmit}: CampaignFormFieldsProps) {
    const ReactQuill = useMemo(() => dynamic(() => import('react-quill'), { ssr: false }),[]);

    const {data: mailingLists, isLoading: isLoadingMailingLists} = useGetMailingListsQuery()
    const {data: accounts = []} = useGetAccountsQuery()
    const [getCampaignHtmlPreview] = useLazyGetCampaignHtmlPreviewQuery()
    const [showPreviewModal, setShowPreviewModal] = useState(false)
    const [previewHtml, setPreviewHtml] = useState("")
    const preview = async () => {
        try {
            const result = await getCampaignHtmlPreview(initialValues.id as string)
            setPreviewHtml(result.data as string)
            setShowPreviewModal(true)
        } catch (e: any) {
            console.log("e is ", e)
        }
    }

    if (isLoadingMailingLists) return <div>Loading...</div>
    return        <> <Formik initialValues={ initialValues } onSubmit={onSubmit}>{props => <Form>
        <div className={"flex flex-col gap-y-4 max-w-3xl"}>
            <div>
                <Button type={"button"} onClick={preview}>Preview Email</Button>
            </div>
            <SelectInput defaultDisplay={"Select an Account"} defaultDisplayValue={''} label="Account" name="accountId" options={accounts} optionValueField={"id"} optionDisplayField={"name"}/>
            <SelectInput  defaultDisplay={"Select a List"} defaultDisplayValue={''} label={"List"} name={"listId"} options={mailingLists} optionValueField="id"
                         optionDisplayField={(o: any) => o.providerList.name }/>
            <TextInput label={"Name"} name={"name"}/>
            <TextInput label={"Subject"} name={"subject"}/>
            <TextInput label={"Reply-To Email"} name={"replyToEmail"}/>
            <TextInput label={"From Email Name"} name={"fromEmailName"}/>
            <div>
                <ReactQuill
                    modules={ {
                    toolbar: {
                    container: toolbar,
                    handlers: {
                    image: imageHandler
                }
                }
                }}

                    className={"h-96"} theme="snow" defaultValue={props.values.body} onChange={(value: string) => props.setFieldValue("body", value)} />
            </div>
            <div className={"mt-10"}>
                <Button type={"submit"}>Save</Button>
            </div>
        </div>

    </Form>}</Formik>
        {showPreviewModal && previewHtml && <div className={`modal ${showPreviewModal ? 'modal-open' : ''}`}>
            <div className="modal-box w-10/12 h-full">
                <div className="modal-action">
                    <button type={"button"} className="btn btn-ghost" onClick={e => setShowPreviewModal(false)}>Close</button>
                </div>
                    <iframe srcDoc={previewHtml} height={500} className={"w-full h-full max-w-full max-h-full"}/>
            </div>
        </div>}

    </>
}