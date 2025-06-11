import Tabs, { Tab } from "./tabs";
import { EventListFilterTypes } from "../models/models";
import useLiveViewUrl from "@hooks/create-liveview-url";

export function EventFilterTabs({
  activeId,
}: {
  activeId: EventListFilterTypes;
}) {
  const { createLiveViewUrl } = useLiveViewUrl();

  if (!createLiveViewUrl) return <div>Loading...</div>;

  const tabs: Tab[] = [
    {
      id: EventListFilterTypes.SHOW_UPCOMING,
      href: createLiveViewUrl("/live/events"),
      name: "Upcoming",
    },
    {
      id: EventListFilterTypes.SHOW_PAST,
      href: createLiveViewUrl("/live/events?filter_type=show-past"),
      name: "Past",
    },
    {
      id: EventListFilterTypes.SHOW_FAVORITES,
      href: createLiveViewUrl("/live/events?filter_type=show-favorites"),
      name: "Starred",
    },
    {
      id: EventListFilterTypes.SHOW_ALL,
      href: createLiveViewUrl("/live/events?filter_type=show-all"),
      name: "All",
    },
    {
      id: EventListFilterTypes.CALENDAR,
      href: "/admin/events/calendar",
      name: "Calendar",
    },
  ];

  const withActive = tabs.map((t) =>
    t.id === activeId ? { ...t, active: true } : t,
  );
  return <Tabs tabs={withActive} />;
}
