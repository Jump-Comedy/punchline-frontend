"use client"
import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";
import {useToastErrorHandler} from "../hooks/toast-error-handler";
import {
    useAddTriggerToAutomationMutation,
    useGetAutomationQuery
} from "../store/apiSlice";
import {ToastContainer} from "react-toastify";
import {useRouter} from "next/navigation";
import {Form, Formik} from "formik";
import {TextInput} from "./forms/text-input";
import {Automation} from "../models/models";
import * as React from "react";

export type AddPromoCodeCreatedToAutomationValues = {
    type: string
    accountId: string
    automationId: string
    promoCodePrefix: string
    dynamicFieldNames: string[]
}

export function getTriggerValue(automation: Automation, fieldName: string): string {
    if (!automation?.trigger?.values) {
        return ""
    }
    const found = automation.trigger.values.find(v => v.fieldName === fieldName)
    return found ? found.fieldValue : ""
}

export default function PromoCodeCreatedTriggerDetails({automationId}: {automationId: string}) {
    const account = useSelector(selectAccount)
    const [addTriggerToAutomation] = useAddTriggerToAutomationMutation()
    const router = useRouter()
    const {data: automation} = useGetAutomationQuery(automationId)

    const save = useToastErrorHandler(async (values: AddPromoCodeCreatedToAutomationValues) => {
        await addTriggerToAutomation(values).unwrap()
        router.push(`/admin/automations/${automationId}/action-details`)
    })
    if (!account || !automation) return <div>Loading...</div>
    return <>
        <ToastContainer/>

        <div className={"flex flex-col max-w-md"}>
            <Formik initialValues={ {
                type: "promo-code-created",
                automationId,
                promoCodePrefix: getTriggerValue(automation, "promoCodePrefix"),
                accountId: account.id,
                dynamicFieldNames: ['promoCode']
            }  } onSubmit={save}><Form className={"flex flex-col gap-y-4"}>

            <p className={"mb-4"}>
                Enter the promo code pattern this automation runs on. Whenever a promo that starts with the
                below prefix is created, this automation will run.
            </p>
                <TextInput label={"Promo Code Prefix"} name={"promoCodePrefix"}/>
            <button className={"btn btn-primary"}>Continue</button>
            </Form></Formik>

        </div>

    </>
}
