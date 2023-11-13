"use client"
import AutomationSteps from "../../../../../../components/automation-steps";
import {useGetAutomationQuery, useGetTriggerTypeQuery} from "../../../../../../store/apiSlice";
import {useSearchParams} from "next/navigation";
import TradableBitsGamePlayedTriggerDetails
    from "../../../../../../components/tradable-bits-game-played-trigger-details";
import PromoCodeCreatedTriggerDetails from "../../../../../../components/promo-code-created-trigger-details";

export default function Page({params}: any) {
    const {data: automation} = useGetAutomationQuery(params.automationId)
    const searchParams = useSearchParams()
    const triggerTypeId = searchParams.get("triggerTypeId") as string
    const {data: triggerType} = useGetTriggerTypeQuery(triggerTypeId)
    if (!triggerType || !automation) return <div>Loading...</div>
    return <>
        <AutomationSteps step={2}/>
        {triggerType.identifier === "tradable-bits-game-played" && <TradableBitsGamePlayedTriggerDetails automationId={params.automationId}/>}
        {triggerType.identifier === "promo-code-created" && <PromoCodeCreatedTriggerDetails automationId={params.automationId}/>}
    </>
}