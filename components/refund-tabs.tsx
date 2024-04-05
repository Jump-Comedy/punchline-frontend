import Tabs, { Tab } from "./tabs";

const tabs: Tab[] = [
  {
    id: "refunds-requested",
    href: "/admin/refunds/requested",
    name: "Requested Refunds",
  },
  {
    id: "refunds-received",
    href: "/admin/refunds/received",
    name: "Completed Refunds",
  },
];

type RefundTabsProps = {
  activeId: string;
};
export function RefundTabs({ activeId }: RefundTabsProps) {
  const withActive = tabs.map((t) =>
    t.id === activeId ? { ...t, active: true } : t,
  );
  return <Tabs tabs={withActive} />;
}
