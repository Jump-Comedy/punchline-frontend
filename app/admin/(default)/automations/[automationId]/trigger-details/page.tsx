"use client"
import AutomationTabs from "../../../../../../components/automation-tabs";
import {useGetAutomationQuery} from "../../../../../../store/apiSlice";
import TradableBitsGamePlayedTriggerDetails
    from "../../../../../../components/tradable-bits-game-played-trigger-details";
import PromoCodeCreatedTriggerDetails from "../../../../../../components/promo-code-created-trigger-details";
import {PageName} from "../../../../../../components/page-name";
import ContestGamePlayedTriggerDetails
    from "../../../../../../components/contest-game-played-trigger-details";

export default function Page({params}: any) {
    const {data: automation} = useGetAutomationQuery(params.automationId)
    if (!automation) return <div>Loading...</div>
    return <>
        <PageName title={`Edit Automation: ${automation.name}`}/>
        <AutomationTabs automationId={automation.id} activeId={"trigger-details"}/>
        {automation.trigger.type.identifier === "tradable-bits-game-played" && <TradableBitsGamePlayedTriggerDetails automationId={params.automationId}/>}
        {automation.trigger.type.identifier === "promo-code-created" && <PromoCodeCreatedTriggerDetails automationId={params.automationId}/>}
        {automation.trigger.type.identifier === "contest-game-played" && <ContestGamePlayedTriggerDetails automationId={params.automationId}/>}
    </>
}
