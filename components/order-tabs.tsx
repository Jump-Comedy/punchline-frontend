import useLiveViewUrl from "@hooks/create-liveview-url";
import Tabs, { Tab } from "./tabs";

type OrderTabsProps = {
  activeId: string;
};
export function OrderTabs({ activeId }: OrderTabsProps) {
  const { createLiveViewUrl } = useLiveViewUrl();

  if (!createLiveViewUrl) return <div></div>;
  const tabs: Tab[] = [
    { id: "orders", href: createLiveViewUrl("/live/orders"), name: "Orders" },
    {
      id: "sales-summary",
      href: "/admin/analytics/product/sales",
      name: "Sales Summary",
    },
  ];
  const withActive = tabs.map((t) =>
    t.id === activeId ? { ...t, active: true } : t,
  );
  return <Tabs tabs={withActive} />;
}
