"use client"
import 'react-quill/dist/quill.snow.css';

import {Form, Formik} from "formik";
import {SelectInput} from "./forms/select-input";
import {TextInput} from "./forms/text-input";
import * as React from "react";
import {useState} from "react";
import {useGetAccountsQuery, useGetMailingListsQuery,} from "../store/apiSlice";
import {toastOptions} from "../utils/toast-options";
import {toast, ToastContainer} from "react-toastify";
import {useRouter} from "next/navigation";
import {Campaign, SubscriberFilter} from "../models/models";
import Link from "next/link";
import {FaAngleDoubleLeft} from "react-icons/fa";
import {CheckboxInput} from "./forms/checkbox-input";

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
    subscriberFilters: SubscriberFilter[]
}

type CampaignFormFieldsProps = {
    initialValues: CampaignValues
    onSubmit: (values: CampaignValues) => Promise<Campaign>
}

export default function CampaignFormFields({initialValues, onSubmit}: CampaignFormFieldsProps) {

    const {data: mailingLists, isLoading: isLoadingMailingLists} = useGetMailingListsQuery()
    const {data: accounts = []} = useGetAccountsQuery()
    const [subscriberFilters, setSubscriberFilters] = useState<SubscriberFilter[]>(initialValues.subscriberFilters)
    const router = useRouter()

    if (isLoadingMailingLists) return <div>Loading...</div>

    async function saveChanges(values: CampaignValues, nextAction: string) {
        values.subscriberFilters = subscriberFilters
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

        <Formik enableReinitialize={true} initialValues={initialValues} onSubmit={onSubmit}>{props => <Form><div className={"flex gap-4 my-1 p-2 bg-gray-200 rounded-xl"}>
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
                {subscriberFilters && subscriberFilters.map((subscriberFilter, subscriberFilterIndex) => <div key={`filter-${subscriberFilter.label}`}>
                    {subscriberFilter.options.length !== 0 && <div>

                 <CheckboxInput onClick={(e: any) => {
                     setSubscriberFilters(filters => {
                         const newFilters = structuredClone(filters)
                         newFilters[subscriberFilterIndex].options = newFilters[subscriberFilterIndex].options.map(o => ({...o, value: e.target.checked ? 'enabled' : ''}))
                         return newFilters
                     })
                        }}
                                checked={!subscriberFilters[subscriberFilterIndex].options.some(o => o.value === '')}
                                name={`all-${subscriberFilter.name}`}
                                label={`All ${subscriberFilter.label}`}/>

                        {<div>

                            {subscriberFilter.options &&
                                <CheckboxInput label={`${subscriberFilter.label} field empty`}
                                               onClick={(e: any) => {
                                                   setSubscriberFilters(filters => {
                                                       const newFilters = structuredClone(filters)
                                                       newFilters[subscriberFilterIndex].includeEmptyField = e.target.checked
                                                       return newFilters
                                                   })
                                               }}
                                               checked={subscriberFilter.includeEmptyField}
                                               name={`subscriberFilters[${subscriberFilterIndex}].includeEmptyField`}/>
                            }
                            {subscriberFilter.options.map((subscriberFilterOption, subscriberFilterOptionIndex) => <div key={`option-${subscriberFilterOption.name}`}>
                            <CheckboxInput checked={ subscriberFilterOption.value !== '' }
                                           onClick={ (e: any) => {
                                               setSubscriberFilters(filters => {
                                                   const newFilters = structuredClone(filters)
                                                   newFilters[subscriberFilterIndex].options[subscriberFilterOptionIndex].value = e.target.checked ? 'enabled' : ''
                                                   return newFilters
                                               })
                                           } }
                                           name={`subscriberFilters[${subscriberFilterIndex}].options[${subscriberFilterOptionIndex}]`}
                                           value={subscriberFilterOption.name}
                                           label={subscriberFilterOption.name}/>
                        </div>)}</div>}
                    </div>}

                    </div>
                )}
                <TextInput label={"Campaign Name"} name={"name"}/>
                <TextInput label={"Subject of Email Customer Sees"} name={"subject"}/>
                <TextInput label={"Email that customer can reply to"} name={"replyToEmail"}/>
                <TextInput label={"Name of Sender that shows up in Customer Inbox"} name={"fromEmailName"}/>
            </div>


            </div>
            </div>

        </Form>}</Formik></>
}