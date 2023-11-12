"use client"
import AutomationSteps from "../../../../../../components/automation-steps";
import {useGetActionTypeQuery, useGetAutomationQuery} from "../../../../../../store/apiSlice";
import {useSearchParams} from "next/navigation";
import SendEmailActionDetails from "../../../../../../components/send-email-action-details";

export default function Page({params}: any) {
    const {data: automation} = useGetAutomationQuery(params.automationId)
    const searchParams = useSearchParams()
    const actionTypeId = searchParams.get("actionTypeId") as string
    const {data: actionType} = useGetActionTypeQuery(actionTypeId)
    if (!actionType || !automation) return <div>Loading...</div>
    return <>
        <AutomationSteps step={4}/>
        {actionType.identifier === "send-email" && <SendEmailActionDetails automationId={params.automationId}/>}
    </>
}