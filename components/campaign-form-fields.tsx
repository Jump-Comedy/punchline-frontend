"use client"
import "react-datepicker/dist/react-datepicker.css";
import {FormikProps} from "formik";
import {TextInput} from "./forms/text-input";
import * as React from "react";
import {useEffect, useState} from "react";
import {ToastContainer} from "react-toastify";
import {CampaignSchedule, CampaignStatus, FilterStrategy, SendStrategy, SubscriberFilter} from "../models/models";
import {CheckboxInput} from "./forms/checkbox-input";
import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";
import {RadioInput} from "./forms/radio-input";
import DatePicker from "react-datepicker";
import dayjs from "dayjs";
import {FaPlusCircle, FaTimes} from "react-icons/fa";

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
    schedule: CampaignSchedule
    filterStrategy: string
    sendStrategy: string
    sendToSubscriberStartPosition?: number
    sendToSubscriberEndPosition?: number
    subscriberCount?: number // mailing list's total count
    targetSubscriberCount?: number // count after filters are applied
}

type CampaignFormFieldsProps = {
    initialValues: CampaignValues
    formProps: FormikProps<CampaignValues>
}

export default function CampaignFormFields({initialValues, formProps}: CampaignFormFieldsProps) {
    const account = useSelector(selectAccount)
    const [subscriberFilters, setSubscriberFilters] = useState<SubscriberFilter[]>(initialValues.subscriberFilters)

    function isStrategy(strategy: SendStrategy): boolean {
        return strategy.toString() === formProps.values.sendStrategy?.toString()
    }

    useEffect(() => {
        formProps.values.subscriberFilters = subscriberFilters
    }, [subscriberFilters])
    if (!account) return <div>Loading...</div>
    return <>
        <ToastContainer/>
        <div className={"flex gap-4"}>
            <div className={"mt-4 max-w-3xl w-full"}>

                <div className={"flex flex-col gap-y-4"}>
                    <div className={"flex flex-col gap-y-4"}>
                        <div className={"block text-sm font-medium leading-6 text-gray-900"}>
                            Select Audience
                        </div>

                        <div className={"flex tabs tabs-lifted"} role="tablist">
                            <div role={"tab"} className={`tab ${formProps.values.filterStrategy === "send-to-all" ? "tab-active" : ""}`}><RadioInput name={"filterStrategy"} value={"send-to-all"} checked={formProps.values.filterStrategy === 'send-to-all'} label={"Send to All"}/></div>
                            <div role={"tab"} className={`tab ${formProps.values.filterStrategy === "apply-filters" ? "tab-active" : ""}`}><RadioInput name={"filterStrategy"} value={"apply-filters"} checked={formProps.values.filterStrategy === 'apply-filters'} label={"Apply Filters"}/></div>
                            <div role={"tab"} className={`tab ${formProps.values.filterStrategy === "apply-index" ? "tab-active" : ""}`}><RadioInput name={"filterStrategy"} value={"apply-index"} checked={formProps.values.filterStrategy === 'apply-index'} label={"Subscriber Index"}/></div>
                        </div>


                        <div className={"flex gap-x-2"}>
                    {formProps.values.filterStrategy === FilterStrategy.APPLY_FILTERS && subscriberFilters && subscriberFilters.map((subscriberFilter, subscriberFilterIndex) => <div
                            key={`filter-${subscriberFilter.label}`}>
                            {subscriberFilter.options.length !== 0 && <div>
                                <CheckboxInput onClick={(e: any) => {
                                    setSubscriberFilters(filters => {
                                        const newFilters = structuredClone(filters)
                                        newFilters[subscriberFilterIndex].options = newFilters[subscriberFilterIndex].options.map(o => ({
                                            ...o,
                                            selected: e.target.checked
                                        }))
                                        return newFilters
                                    })
                                }}
                                               checked={subscriberFilters[subscriberFilterIndex].options.every(o => o.selected)}
                                               name={`all-${subscriberFilter.name}`}
                                               label={`All ${subscriberFilter.label}`}/>

                                {<div>

                                    {subscriberFilter.hasEmptyField && subscriberFilter.options &&
                                        <CheckboxInput label={`No ${subscriberFilter.label} value`}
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
                                    {subscriberFilter.options.map((subscriberFilterOption, subscriberFilterOptionIndex) =>
                                        <div key={`option-${subscriberFilterOption.name}`}>
                                            <CheckboxInput checked={subscriberFilterOption.selected}
                                                           onClick={(e: any) => {
                                                               setSubscriberFilters(filters => {
                                                                   const newFilters = structuredClone(filters)
                                                                   newFilters[subscriberFilterIndex].options[subscriberFilterOptionIndex].selected = e.target.checked
                                                                   return newFilters
                                                               })
                                                           }}
                                                           name={`subscriberFilters[${subscriberFilterIndex}].options[${subscriberFilterOptionIndex}]`}
                                                           value={subscriberFilterOption.value}
                                                           label={subscriberFilterOption.name}/>
                                        </div>)}</div>}
                            </div>}

                        </div>
                    )}
                        </div>

                    {formProps.values.filterStrategy === FilterStrategy.APPLY_INDEX && <div className={"flex gap-y-4 flex-col"}>
                        <div className={"text-gray-500 text-sm"}>
                            Subscriber Count: {formProps.values.subscriberCount}
                        </div>
                        <div className={"flex"}>
                            <TextInput label={"Subscriber From"} name={"sendToSubscriberStartPosition"}/>
                            <TextInput label={"Subscriber To"} name={"sendToSubscriberEndPosition"}/>
                        </div>
                    </div>}
                    </div>
                    <div className={"flex flex-col gap-y-4 w-96"}>
                    <TextInput label={"Campaign Name"} name={"name"}/>
                    <TextInput disabled={formProps.values.sendStrategy === SendStrategy.SEND_LATER && formProps.values.status === CampaignStatus.DRAFT} label={"Subject of Email Customer Sees"} name={"subject"}/>
                    <TextInput label={"Email that customer can reply to"} name={"replyToEmail"}/>
                    <TextInput label={"Name of Sender that shows up in Customer Inbox"} name={"fromEmailName"}/>
                    </div>

                    {initialValues.status === CampaignStatus.DRAFT.toString() && <div className={"flex flex-col"}>
                        <RadioInput name={"sendStrategy"} value={SendStrategy.SEND_NOW} label={"Send Once Now"}
                                    checked={isStrategy(SendStrategy.SEND_NOW)} />
                        <RadioInput name={"sendStrategy"}
                                    checked={isStrategy(SendStrategy.SEND_LATER)}
                                    value={SendStrategy.SEND_LATER} label={"Send Multiple Times"}
                                    onClick={() => {
                                        if (formProps.values.schedule?.payloads.length === 0) {
                                            formProps.setFieldValue(`schedule.payloads`,
                                                [{
                                                    date: new Date(),
                                                    overrides: {subject: formProps.values.subject as string}
                                                }])
                                        }
                                    }}/>
                        {isStrategy(SendStrategy.SEND_LATER) && <div className={"flex flex-col gap-4"}>{
                            formProps.values.schedule.payloads.map((s, i) => <div key={i} className={"flex flex-col"}>
                                <div className={"flex grow gap-x-2 items-center"}>


                                    <div className={"form-control"}>
                                        <div className={"label"}><span className={"label-text"}>Date</span></div>
                                        <DatePicker showTimeSelect autoComplete='off'
                                                    className={`input input-bordered`}
                                                                    dateFormat={'MMM d, yyyy h:mm a'}
                                                                    name={`schedule.payloads[${i}].date`}
                                                                    selected={dayjs(s?.date ? s.date : new Date()).toDate()}
                                                                    onChange={(date: any) => {
                                                                        const payloads = structuredClone(formProps.values.schedule.payloads)
                                                                        payloads[i].date = date
                                                                        formProps.setFieldValue(`schedule.payloads`, payloads)
                                                                    }}
                                    /></div>
                                    <div className={"w-full"}>
                                        <TextInput label={"Subject"} name={`schedule.payloads[${i}].overrides.subject`}/>
                                    </div>
                                    <div className={"pt-6"}>{formProps.values.schedule.payloads?.length > 1 && <button type={"button"} onClick={() => {
                                        const payloads = structuredClone(formProps.values.schedule.payloads)
                                        payloads.splice(i, 1)
                                        formProps.setFieldValue(`schedule.payloads`, payloads)
                                        }}>
                                        <FaTimes/>
                                    </button>}</div>
                                </div>
                            </div>)}

                            <div className={"flex items-center place-content-center"}>
                                <button className={"btn btn-accent btn-xs"} type={"button"} onClick={() => {
                                const payloads = structuredClone(formProps.values.schedule.payloads)
                                payloads.push({
                                    date: new Date(),
                                    overrides: {subject: formProps.values.subject as string}
                                })
                                formProps.setFieldValue(`schedule.payloads`, payloads)


                            }}><FaPlusCircle/> Add More
                            </button></div>
                        </div>}

                    </div>}
                    <div></div>

                </div>


            </div>
        </div>
    </>
}
