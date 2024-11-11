import Tabs, { Tab } from "./tabs";

type PreSaleNotificationTabProps = {
  active_id: string;
  product_id: string;
};
export function PreSaleNotificationTabs({
  product_id,
  active_id,
}: PreSaleNotificationTabProps) {
  const tabs: Tab[] = [
    {
      id: "product",
      href: `/admin/events/${product_id}/pre-sale-signups`,
      name: "For This Event",
    },
    {
      id: "summary",
      href: `/admin/events/${product_id}/pre-sale-signups-summary`,
      name: "Overall Summary",
    },
  ];
  const withActive = tabs.map((t) =>
    t.id === active_id ? { ...t, active: true } : t,
  );

  return <Tabs tabs={withActive} />;
}
