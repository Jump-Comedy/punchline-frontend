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
      id: "winners",
      href: `/admin/contests/${contestId}/winners`,
      name: "Contest Winners",
    },
  ];
  const withActive = tabs.map((t) =>
    t.id === activeId ? { ...t, active: true } : t,
  );
  return <Tabs tabs={withActive} />;
}
