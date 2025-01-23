import useLiveViewUrl from "@hooks/create-liveview-url";
import Tabs, { Tab } from "./tabs";


type OrderTabsProps = {
  activeId: string;
};
export function OrderTabs({ activeId }: OrderTabsProps) {
  const {createLiveViewUrl} = useLiveViewUrl()

  if (!createLiveViewUrl) return <div></div>;
  const tabs: Tab[] = [
    { id: "orders", href: createLiveViewUrl("/live/orders"), name: "Orders" },
    {
      id: "find-order",
      href: "/admin/analytics/orders/find",
      name: "Find Order",
    },
    {
      id: "sales-summary",
      href: "/admin/analytics/product/sales",
      name: "Sales Summary",
    },
    { id: "customers", href: "/admin/analytics/customers", name: "Customers" },
    { id: "charts", href: "/admin/analytics/charts", name: "Charts" },
  ];
  const withActive = tabs.map((t) =>
    t.id === activeId ? { ...t, active: true } : t,
  );
  return <Tabs tabs={withActive} />;
}
