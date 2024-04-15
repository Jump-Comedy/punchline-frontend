import Tabs, { Tab } from "./tabs";

type AutomationStepsProps = {
  automationId: string;
  activeId: string;
};

export default function AutomationTabs({
  automationId,
  activeId,
}: AutomationStepsProps) {
  const tabs: Tab[] = [
    {
      id: "trigger-details",
      href: `/admin/automations/${automationId}/trigger-details`,
      name: "When this happens...",
    },
    {
      id: "action-details",
      href: `/admin/automations/${automationId}/action-details`,
      name: "Then do that...",
    },
  ];
  const withActive = tabs.map((t) =>
    t.id === activeId ? { ...t, active: true } : t,
  );
  return <Tabs tabs={withActive} />;
}
