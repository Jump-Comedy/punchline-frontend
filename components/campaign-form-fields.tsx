"use client"
import 'react-quill/dist/quill.snow.css';

import {FormikProps} from "formik";
import {TextInput} from "./forms/text-input";
import * as React from "react";
import {useEffect, useState} from "react";
import {ToastContainer} from "react-toastify";
import {SubscriberFilter} from "../models/models";
import {CheckboxInput} from "./forms/checkbox-input";
import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";

export type CampaignValues = {
    id?: string
    name?: string
    body?: string
    replyToEmail?: string
    fromEmailName?: string
    subject?: string
    accountId?: string
    status?: string
    editorContent?: string
    subscriberFilters: SubscriberFilter[]
    productId?: string
}

type CampaignFormFieldsProps = {
    initialValues: CampaignValues
    formProps: FormikProps<CampaignValues>
}

export default function CampaignFormFields({initialValues, formProps}: CampaignFormFieldsProps) {
    const account = useSelector(selectAccount)
    const [subscriberFilters, setSubscriberFilters] = useState<SubscriberFilter[]>(initialValues.subscriberFilters)
    useEffect(() => {
        formProps.values.subscriberFilters = subscriberFilters
    }, [subscriberFilters])
    if (!account) return <div>Loading...</div>
    return        <>
        <ToastContainer/>
        <div className={"flex gap-4"}>
            <div className={"bg-gray-100 p-10 rounded-xl bordered mt-4 m-auto"}>

            <div className={"flex flex-col gap-y-4"}>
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
        </>
}