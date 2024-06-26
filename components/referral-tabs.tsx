import Tabs, { Tab } from "./tabs";

const tabs: Tab[] = [
  {
    id: "payable-amounts",
    href: "/admin/referrals/payable-amounts",
    name: "Payable",
  },
  {
    id: "transactions",
    href: "/admin/referrals/transactions",
    name: "Transactions",
  },
  {
    id: "summary",
    href: "/admin/referrals/referred-accounts-summary",
    name: "Referred Accounts",
  },
  {
    id: "profit-share",
    href: "/admin/referrals/profit-share",
    name: "Profit Share Summary",
  },
  {
    id: "referral-links",
    href: "/admin/referrals/links",
    name: "Referral Links",
  },
];
type PaymentTabsProps = {
  activeId: string;
};
export function ReferralTabs({ activeId }: PaymentTabsProps) {
  const withActive = tabs.map((t) =>
    t.id === activeId ? { ...t, active: true } : t,
  );
  return <Tabs tabs={withActive} />;
}
