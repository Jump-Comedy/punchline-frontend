import Tabs, { Tab } from "./tabs";
import { EventListFilterTypes } from "../models/models";

const tabs: Tab[] = [
  {
    id: EventListFilterTypes.SHOW_UPCOMING,
    href: "/admin/events/upcoming",
    name: "Upcoming",
  },
  {
    id: EventListFilterTypes.SHOW_PAST,
    href: "/admin/events/past",
    name: "Past",
  },
  {
    id: EventListFilterTypes.SHOW_FAVORITES,
    href: "/admin/events/favorites",
    name: "Starred",
  },
  { id: EventListFilterTypes.SHOW_ALL, href: "/admin/events", name: "All" },
  {
    id: EventListFilterTypes.CALENDAR,
    href: "/admin/events/calendar",
    name: "Calendar",
  },
];

export function EventFilterTabs({
  activeId,
}: {
  activeId: EventListFilterTypes;
}) {
  const withActive = tabs.map((t) =>
    t.id === activeId ? { ...t, active: true } : t,
  );
  return <Tabs tabs={withActive} />;
}
