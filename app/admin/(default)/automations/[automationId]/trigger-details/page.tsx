"use client";
import AutomationTabs from "../../../../../../components/automation-tabs";
import { useGetAutomationQuery } from "../../../../../../store/apiSlice";
import { PageName } from "../../../../../../components/page-name";
import ContestGamePlayedTriggerDetails from "../../../../../../components/automations/contest-game-played-trigger-details";

export default function Page({ params }: any) {
  const { data: automation } = useGetAutomationQuery(params.automationId);
  if (!automation) return <div>Loading...</div>;
  return (
    <>
      <PageName title={`Edit Automation: ${automation.name}`} />
      <AutomationTabs
        automationId={automation.id}
        activeId={"trigger-details"}
      />
      {automation.trigger.type.identifier === "contest-game-played" && (
        <ContestGamePlayedTriggerDetails automationId={params.automationId} />
      )}
    </>
  );
}
