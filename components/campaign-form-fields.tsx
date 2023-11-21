"use client"
import 'react-quill/dist/quill.snow.css';
import "react-datepicker/dist/react-datepicker.css";
import {FormikProps} from "formik";
import {TextInput} from "./forms/text-input";
import * as React from "react";
import {useEffect, useState} from "react";
import {ToastContainer} from "react-toastify";
import {CampaignSchedule, FilterStrategy, SendStrategy, SubscriberFilter} from "../models/models";
import {CheckboxInput} from "./forms/checkbox-input";
import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";
import {RadioInput} from "./forms/radio-input";
import DatePicker from "react-datepicker";
import {formatDateStored, fromDateStoredToDate} from "../utils/date";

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
    const [schedule, setSchedule] = useState<CampaignSchedule>(initialValues.schedule)

    function isStrategy(strategy: SendStrategy): boolean {
        return strategy.toString() === schedule.sendStrategy.toString()
    }

    useEffect(() => {
        formProps.values.subscriberFilters = subscriberFilters
        formProps.values.schedule = schedule
    }, [subscriberFilters, schedule])
    if (!account) return <div>Loading...</div>
    return <>
        <ToastContainer/>
        <div className={"flex gap-4"}>
            <div className={"bg-gray-100 p-10 rounded-xl bordered mt-4 m-auto"}>

                <div className={"flex flex-col gap-y-4"}>
                    <div className={"bg-gray-200 p-4 rounded"}>
                    <div className={"flex gap-x-2"}>
                    <RadioInput name={"filterStrategy"} value={"send-to-all"} checked={formProps.values.filterStrategy === 'send-to-all' || !formProps.values.filterStrategy} label={"Send to All"}/>
                    <RadioInput name={"filterStrategy"} value={"apply-filters"} checked={formProps.values.filterStrategy === 'apply-filters'} label={"Apply Filters"}/>
                    <RadioInput name={"filterStrategy"} value={"apply-index"} checked={formProps.values.filterStrategy === 'apply-index'} label={"Subscriber Index"}/>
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

                    {formProps.values.filterStrategy === FilterStrategy.APPLY_INDEX && <div className={"flex flex-col"}>
                        <div className={"text-gray-500 text-sm"}>
                            Subscriber Count: {formProps.values.subscriberCount}
                        </div>
                        <div className={"flex"}>
                            <TextInput label={"Subscriber From"} name={"sendToSubscriberStartPosition"}/>
                            <TextInput label={"Subscriber To"} name={"sendToSubscriberEndPosition"}/>
                        </div>
                    </div>}
                    </div>
                    <TextInput label={"Campaign Name"} name={"name"}/>
                    <TextInput label={"Subject of Email Customer Sees"} name={"subject"}/>
                    <TextInput label={"Email that customer can reply to"} name={"replyToEmail"}/>
                    <TextInput label={"Name of Sender that shows up in Customer Inbox"} name={"fromEmailName"}/>

                    <div className={"flex flex-col"}>
                        <RadioInput name={"sendStrategy"} value={SendStrategy.SEND_ONCE_NOW} label={"Send Once Now"}
                                    checked={isStrategy(SendStrategy.SEND_ONCE_NOW)} onClick={() => {
                            setSchedule(s => {
                                const newSchedule = structuredClone(s)
                                newSchedule.sendStrategy = SendStrategy.SEND_ONCE_NOW
                                return newSchedule
                            })
                        }
                        }/>

                        <RadioInput checked={isStrategy(SendStrategy.SEND_ONCE_LATER)}
                                    name={"sendStrategy"}
                                    value={SendStrategy.SEND_ONCE_LATER}
                                    label={"Send Once Later"}
                                    onClick={() => {
                                        setSchedule(s => {
                                            const newSchedule = structuredClone(s)
                                            newSchedule.sendStrategy = SendStrategy.SEND_ONCE_LATER
                                            if (newSchedule.dates.length === 0) {
                                                newSchedule.dates.push(formatDateStored(new Date().toString()))
                                            }
                                            return newSchedule
                                        })
                                    }}
                        />
                        {isStrategy(SendStrategy.SEND_ONCE_LATER) && <DatePicker showTimeSelect autoComplete='off'
                                                                                 dateFormat={'MMM d, yyyy h:mm a'}
                                                                                 name={`scheduledAt`}
                                                                                 selected={schedule.dates.length === 0 ? new Date() : fromDateStoredToDate(schedule.dates[0])}
                                                                                 onChange={(date: any) => {
                                                                                     setSchedule(s => {
                                                                                         const newSchedule = structuredClone(s)
                                                                                         if (newSchedule.dates.length !== 0) {
                                                                                             newSchedule.dates[0] = formatDateStored(date.toString())
                                                                                         }
                                                                                         return newSchedule
                                                                                     })
                                                                                 }}
                        />}

                        <RadioInput name={"sendStrategy"}
                                    checked={isStrategy(SendStrategy.SEND_MULTIPLE_TIMES)}
                                    value={SendStrategy.SEND_MULTIPLE_TIMES} label={"Send Multiple Times"}
                                    onClick={() => {
                                        setSchedule(s => {
                                            const newSchedule = structuredClone(s)
                                            newSchedule.sendStrategy = SendStrategy.SEND_MULTIPLE_TIMES
                                            if (newSchedule.dates.length === 0) {
                                                newSchedule.dates.push(formatDateStored(new Date().toString()))
                                            } else if (newSchedule.dates.length === 1) {
                                                newSchedule.dates.push(formatDateStored(new Date().toString()))
                                            }
                                            return newSchedule
                                        })

                                    }
                                    }/>
                        {isStrategy(SendStrategy.SEND_MULTIPLE_TIMES) && <>{
                            schedule.dates.map((s, i) => <div key={i} className={"flex flex-col"}>
                                <div className={"flex"}><DatePicker showTimeSelect autoComplete='off'
                                                                    dateFormat={'MMM d, yyyy h:mm a'}
                                                                    name={`sendLaterSchedule[${i}]`}
                                                                    selected={fromDateStoredToDate(schedule.dates[i])}
                                                                    onChange={(date: any) => {
                                                                        setSchedule(s => {
                                                                            const newSchedule = structuredClone(s)
                                                                            newSchedule.dates[i] = formatDateStored(date.toString())
                                                                            return s
                                                                        })
                                                                    }}
                                />
                                    <button type={"button"} onClick={() => {
                                        setSchedule(s => {
                                            const newSchedule = structuredClone(s)
                                            newSchedule.dates.splice(i, 1)
                                            return newSchedule
                                        })
                                    }}>X
                                    </button>
                                </div>
                            </div>)}

                            <button type={"button"} onClick={() => {
                                setSchedule(s => {
                                    const newSchedule = structuredClone(s)
                                    newSchedule.dates.push(formatDateStored(new Date().toString()))
                                    return newSchedule
                                })
                            }}>Add More
                            </button>
                        </>}

                    </div>
                    <div></div>

                </div>


            </div>
        </div>
    </>
}