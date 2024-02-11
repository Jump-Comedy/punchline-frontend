import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";
import {useAddTriggerToAutomationMutation, useGetAutomationQuery, useGetContestsQuery} from "../store/apiSlice";
import {useRouter} from "next/navigation";
import {ToastContainer} from "react-toastify";
import {Form, Formik} from "formik";
import * as React from "react";
import {getTriggerValue} from "./promo-code-created-trigger-details";
import {useToastErrorHandler} from "../hooks/toast-error-handler";
import {SelectInput} from "./forms/select-input";

export type AddContestGamePlayedWithMarketingOptInValues = {
    type: string
    accountId: string
    automationId: string
    contestId: string
}

export default function ContestGamePlayedTriggerDetails({automationId}: {automationId: string}) {
    const account = useSelector(selectAccount)
    const [addTriggerToAutomation] = useAddTriggerToAutomationMutation()
    const router = useRouter()
    const {data: automation} = useGetAutomationQuery(automationId)
    const {data: contests} = useGetContestsQuery()

    const save = useToastErrorHandler(async (values: AddContestGamePlayedWithMarketingOptInValues) => {
        await addTriggerToAutomation(values).unwrap()
        router.push(`/admin/automations/${automationId}/action-details`)
    })

    if (!account || !automation || !contests) return <div>Loading...</div>
    return <div>
        <ToastContainer/>

        <div className={"flex flex-col max-w-md"}>
            <Formik initialValues={ {
                type: "contest-game-played",
                automationId,
                contestId: getTriggerValue(automation, "contestId"),
                accountId: account.id,
                dynamicFieldNames: ['contestEntryId']
            }  } onSubmit={save}><Form className={"flex flex-col gap-y-4"}>

                <p className={"mb-4"}>
                    Select the contest this applies to
                </p>
                <SelectInput defaultDisplay={"Select a Contest"} label={"Contest"} name={"contestId"} options={contests} optionDisplayField={"name"} optionValueField={"id"} />
                <button className={"btn btn-primary"}>Continue</button>
            </Form></Formik>

        </div>


    </div>
}
