"use client"
import 'react-quill/dist/quill.snow.css';

import {Form, Formik} from "formik";
import {SelectInput} from "./forms/select-input";
import {TextInput} from "./forms/text-input";
import * as React from "react";
import {useGetAccountsQuery, useGetMailingListsQuery} from "../store/apiSlice";
import {toastOptions} from "../utils/toast-options";
import {toast, ToastContainer} from "react-toastify";
import {useRouter} from "next/navigation";
import {Campaign} from "../models/models";
import Link from "next/link";
import {FaAngleDoubleLeft} from "react-icons/all";

export type CampaignValues = {
    id?: string
    name?: string
    body?: string
    mailingListId?: string
    replyToEmail?: string
    fromEmailName?: string
    subject?: string
    accountId?: string
    status?: string
    editorContent?: string
}

type CampaignFormFieldsProps = {
    initialValues: CampaignValues
    onSubmit: (values: CampaignValues) => Promise<Campaign>
}

export default function CampaignFormFields({initialValues, onSubmit}: CampaignFormFieldsProps) {

    const {data: mailingLists, isLoading: isLoadingMailingLists} = useGetMailingListsQuery()
    const {data: accounts = []} = useGetAccountsQuery()
    const router = useRouter()

    if (isLoadingMailingLists) return <div>Loading...</div>

    async function saveChanges(values: CampaignValues, nextAction: string) {
        try {
            const campaignResult = await onSubmit(values)
            if (nextAction === 'exit') {
                router.push("/admin/marketing/campaigns")
            } else if (nextAction === 'next') {
                router.push(`/admin/marketing/campaigns/${campaignResult.id}/review?cache=${Math.random()}`)
            } else if (nextAction === 'design') {
                router.push(`/admin/marketing/campaigns/email-builder?campaignId=${campaignResult.id}`)
            }

        } catch (e: any) {
            toast.warning(e.data.error[0], toastOptions)
        }
    }

    return        <>

        <Formik initialValues={initialValues} onSubmit={onSubmit}>{props => <Form><div className={"flex gap-4 my-1 p-2 bg-gray-200 rounded-xl"}>
            <div className={"grow flex gap-x-4"}>
                <div className={"grow"}>
                    <Link href={`/admin/marketing/campaigns/email-builder?campaignId=${initialValues.id}`} className={"btn btn-ghost"}><FaAngleDoubleLeft/> Back</Link>
                </div>
                <div className={"flex grow place-content-end"}>
                    <button onClick={() => saveChanges(props.values, 'exit')} type={"button"} className={"btn btn-ghost"}>Save Changes & Send Later</button>
                    <button onClick={() => saveChanges(props.values, 'next')} type={"button"} className={"btn btn-primary"}>Save Changes & Review Email</button>
                </div>
            </div>
        </div>


        <ToastContainer/>
        <div className={"flex gap-4"}>
            <div className={"bg-gray-100 p-10 rounded-xl bordered mt-4 m-auto"}>

            <div className={"flex flex-col gap-y-4"}>
                <SelectInput defaultDisplay={"Select an Account"} defaultDisplayValue={''} label="Account"
                             name="accountId" options={accounts} optionValueField={"id"} optionDisplayField={"name"}/>
                <SelectInput defaultDisplay={"Select a List"} defaultDisplayValue={''} label={"List"} name={"mailingListId"}
                             options={mailingLists} optionValueField="id"
                             optionDisplayField={(o: any) => o.providerList.name}/>
                <TextInput label={"Campaign Name"} name={"name"}/>
                <TextInput label={"Subject of Email Customer Sees"} name={"subject"}/>
                <TextInput label={"Email that customer can reply to"} name={"replyToEmail"}/>
                <TextInput label={"Name of Sender that shows up in Customer Inbox"} name={"fromEmailName"}/>
            </div>


            </div>
            </div>

        </Form>}</Formik></>
}