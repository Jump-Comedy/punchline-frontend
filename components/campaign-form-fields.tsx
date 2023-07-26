"use client"
import 'react-quill/dist/quill.snow.css';

import {Form, Formik} from "formik";
import {SelectInput} from "./forms/select-input";
import {TextInput} from "./forms/text-input";
import Button from "./forms/button";
import * as React from "react";
import {useMemo, useState} from "react";
import {
    useGetAccountsQuery,
    useGetMailingListsQuery,
    useGetTemplatesQuery,
    useLazyGetCampaignHtmlPreviewQuery,
    useUpdateCampaignStatusMutation
} from "../store/apiSlice";
import dynamic from "next/dynamic";
import {Message} from "./message";
import {toastOptions} from "../utils/toast-options";
import {toast, ToastContainer} from "react-toastify";

export type CampaignValues = {
    id?: string
    name: string
    body: string
    listId: string
    replyToEmail: string
    fromEmailName: string
    subject: string
    accountId: string
    templateId?: string
    status: string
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
    const {data: templates = []} = useGetTemplatesQuery("campaign-template")
    const [getCampaignHtmlPreview] = useLazyGetCampaignHtmlPreviewQuery()
    const [showPreviewModal, setShowPreviewModal] = useState(false)
    const [showStartCampaignModal, setShowStartCampaignModal] = useState(false)
    const [updateCampaignStatus] = useUpdateCampaignStatusMutation()
    const [previewHtml, setPreviewHtml] = useState("")
    const [justPublished, setJustPublished] = useState(false)

    const publishCampaign = async (values: CampaignValues) => {
        try {
            await updateCampaignStatus({id: values.id as string, status: 'running'}).unwrap()
            setJustPublished(true)
        } catch (e: any) {
            toast.warning("Could not publish", toastOptions)
        }
    }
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
    return        <> <ToastContainer/> {justPublished ?
        <Message message={"Campaign has been published and emails are being sent."} type={"success"}
                 title={"Campaign Published!"}/> :
        <Formik initialValues={initialValues} onSubmit={onSubmit}>{props => <Form>
            <div className={"flex flex-col gap-y-4 max-w-3xl"}>
                {initialValues.id && <div className={"flex gap-x-6"}>
                    <Button type={"button"} onClick={preview}>Preview Email</Button>
                    <Button onClick={() => setShowStartCampaignModal(true)}
                            additionalclassnames={"!bg-green-600 !focus:ring-green-500"}
                            type={"button"}>Start Campaign</Button>
                </div>}
                <SelectInput defaultDisplay={"Select an Account"} defaultDisplayValue={''} label="Account"
                             name="accountId" options={accounts} optionValueField={"id"} optionDisplayField={"name"}/>
                <SelectInput defaultDisplay={"Select an Template"} defaultDisplayValue={''} label="Template"
                             name="templateId" options={templates} optionValueField={"id"} optionDisplayField={"name"}/>
                <SelectInput defaultDisplay={"Select a List"} defaultDisplayValue={''} label={"List"} name={"listId"}
                             options={mailingLists} optionValueField="id"
                             optionDisplayField={(o: any) => o.providerList.name}/>
                <TextInput label={"Name"} name={"name"}/>
                <TextInput label={"Subject"} name={"subject"}/>
                <TextInput label={"Reply-To Email"} name={"replyToEmail"}/>
                <TextInput label={"From Email Name"} name={"fromEmailName"}/>
                <div>
                    <ReactQuill
                        modules={{
                            toolbar: {
                                container: toolbar,
                                handlers: {
                                    image: imageHandler
                                }
                            }
                        }}

                        className={"h-96"} theme="snow" defaultValue={props.values.body}
                        onChange={(value: string) => props.setFieldValue("body", value)}/>
                </div>
                <>{initialValues.status === "draft" ? <div className={"mt-16 gap-x-8 flex"}>
                        <Button type={"submit"}>Save Changes</Button>
                    </div> :
                    <div className={"mt-16"}><Message message={"Published campaigns cannot be edited"} type={"warning"}
                                                      title={"Campaign Published"}/></div>}</>
            </div>

            {showStartCampaignModal && <div className={`modal ${showStartCampaignModal ? 'modal-open' : ''}`}>

                <div className="modal-box">
                    <p>Are you sure you want to start the campaign? This will email people.</p>
                    <button type={"button"} className="btn btn-ghost"
                            onClick={() => setShowStartCampaignModal(false)}>Cancel
                    </button>
                    <Button type={"button"} onClick={() => publishCampaign(props.values)}>Publish</Button>
                </div>
            </div>}

        </Form>}</Formik>}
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