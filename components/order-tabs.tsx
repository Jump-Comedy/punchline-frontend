import Tabs, { Tab } from "./tabs";

const tabs: Tab[] = [
  { id: "orders", href: "/admin/analytics/orders", name: "Orders" },
  {
    id: "sales-summary",
    href: "/admin/analytics/product/sales",
    name: "Sales Summary",
  },
  { id: "customers", href: "/admin/analytics/customers", name: "Customers" },
  {
    id: "find-order",
    href: "/admin/analytics/orders/find",
    name: "Find Order",
  },
  { id: "charts", href: "/admin/analytics/charts", name: "Charts" },
];
type OrderTabsProps = {
  activeId: string;
};
export function OrderTabs({ activeId }: OrderTabsProps) {
  const withActive = tabs.map((t) =>
    t.id === activeId ? { ...t, active: true } : t,
  );
  return <Tabs tabs={withActive} />;
}
