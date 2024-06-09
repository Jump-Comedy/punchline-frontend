import Tabs, { Tab } from "./tabs";

export function AccountSettingsTab({ activeId }: { activeId: string }) {
  const tabs: Tab[] = [
    { id: "basic", href: `/admin/accounts/settings`, name: "Account Settings" },
    {
      id: "review-email",
      href: `/admin/accounts/settings/review-email`,
      name: "After Show Ask Customer for Rating Email",
    },
    {
      id: "analytics",
      href: `/admin/accounts/settings/analytics`,
      name: "Analytics Trackers",
    },
  ];
  const withActive = tabs.map((t) =>
    t.id === activeId ? { ...t, active: true } : t,
  );
  return <Tabs tabs={withActive} />;
}
