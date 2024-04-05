import Tabs, { Tab } from "./tabs";

const tabs: Tab[] = [
  {
    id: "seating-charts",
    href: "/admin/seating-charts",
    name: "Seating Charts",
  },
  {
    id: "seating-chart-templates",
    href: "/admin/seating-charts/templates",
    name: "Common Seating Charts",
  },
];

export function SeatingChartTabs({ activeId }: { activeId: string }) {
  const withActive = tabs.map((t) =>
    t.id === activeId ? { ...t, active: true } : t,
  );
  return <Tabs tabs={withActive} />;
}
