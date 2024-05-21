import Tabs, { Tab } from "./tabs";
import { ROLE_ADMIN, useAdminUser } from "../hooks/admin-user";

const tabs: Tab[] = [
  { id: "campaigns", href: "/admin/marketing/campaigns", name: "Campaigns" },
  { id: "lists", href: "/admin/marketing/lists", name: "Mailing List" },
  { id: "labels", href: "/admin/marketing/labels", name: "Labels" },
  { id: "settings", href: "/admin/marketing/settings", name: "Brand Settings" },
];
type PaymentTabsProps = {
  activeId: string;
};
export function MarketingTabs({ activeId }: PaymentTabsProps) {
  const withActive = tabs.map((t) =>
    t.id === activeId ? { ...t, active: true } : t,
  );
  return <Tabs tabs={withActive} />;
}
