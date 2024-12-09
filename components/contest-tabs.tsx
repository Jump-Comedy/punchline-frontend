import Tabs, { Tab } from "./tabs";

type ContestTabsProps = {
  activeId: string;
  contestId: string;
};
export function ContestTabs({ activeId, contestId }: ContestTabsProps) {
  const tabs: Tab[] = [
    {
      id: "edit",
      href: `/admin/contests/${contestId}/edit`,
      name: "Edit Contest",
    },
    {
      id: "entries",
      href: `/admin/contests/${contestId}/entries`,
      name: "Contest Entries",
    },
    {
      id: "prizes",
      href: `/admin/contests/${contestId}/prizes`,
      name: "Prizes",
    },
    {
      id: "discounts",
      href: `/admin/contests/${contestId}/discounts`,
      name: "Promo Codes",
    },
  ];
  const withActive = tabs.map((t) =>
    t.id === activeId ? { ...t, active: true } : t,
  );
  return <Tabs tabs={withActive} />;
}
