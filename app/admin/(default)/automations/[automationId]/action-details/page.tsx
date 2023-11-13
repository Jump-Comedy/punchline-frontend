"use client"
import AutomationTabs from "../../../../../../components/automation-tabs";
import {useGetAutomationQuery} from "../../../../../../store/apiSlice";
import SendEmailActionDetails from "../../../../../../components/send-email-action-details";
import {PageName} from "../../../../../../components/page-name";

export default function Page({params}: any) {
    const {data: automation} = useGetAutomationQuery(params.automationId)
    if (!automation) return <div>Loading...</div>
    return <>
        <PageName title={`Edit Automation: ${automation.name}`}/>
        <AutomationTabs automationId={automation.id} activeId={"action-details"}/>
        {automation.action.type.identifier === "send-email" && <SendEmailActionDetails automationId={params.automationId}/>}
    </>
}