import Tabs, { Tab } from "@components/tabs";

export default function CheckoutFieldsTabs({ activeId }: { activeId: string }) {
  const tabs: Tab[] = [
    {
      id: "fields",
      href: `/admin/checkout-fields`,
      name: "Checkout Fields",
    },
    {
      id: "report",
      href: `/admin/checkout-fields/report`,
      name: "View Report",
    },
  ];
  const withActive = tabs.map((t) =>
    t.id === activeId ? { ...t, active: true } : t,
  );
  return <Tabs tabs={withActive} />;
}
