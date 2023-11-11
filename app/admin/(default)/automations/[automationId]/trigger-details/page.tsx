"use client"
import AutomationSteps from "../../../../../../components/automation-steps";
import {PageName} from "../../../../../../components/page-name";
import {useGetAutomationQuery, useGetTriggerTypeQuery, useGetTriggerTypesQuery} from "../../../../../../store/apiSlice";
import {SelectInput} from "../../../../../../components/forms/select-input";
import {Formik} from "formik";
import {useSearchParams} from "next/navigation";
import TradableBitsGamePlayedTriggerDetails
    from "../../../../../../components/tradable-bits-game-played-trigger-details";

export default function Page({params}: any) {
    const {data: automation} = useGetAutomationQuery(params.automationId)
    const searchParams = useSearchParams()
    const triggerTypeId = searchParams.get("triggerTypeId") as string
    const {data: triggerType} = useGetTriggerTypeQuery(triggerTypeId)
    if (!triggerType || !automation) return <div>Loading...</div>
    return <>
        <AutomationSteps step={2}/>
        {triggerType.identifier === "tradable-bits-game-played" && <TradableBitsGamePlayedTriggerDetails automationId={params.automationId}/>}
    </>
}