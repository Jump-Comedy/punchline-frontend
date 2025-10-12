"use client";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { useCalendarEvents } from "@hooks/calendar-events";
import { PageNameNew } from "@components/page-name-new";
import { EventFilterTabs } from "@components/events-filter-tab";
import * as React from "react";
import { EventListFilterTypes } from "@models/models";
import CalendarEvents from "@components/calendar-events";
import { useDocumentTitle } from "usehooks-ts";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page() {
  const events = useCalendarEvents();
  useDocumentTitle("Event Calendar");
  const { createLiveViewUrl } = useLiveViewUrl();

  if (!events) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Manage Events"} />

      <EventFilterTabs activeId={EventListFilterTypes.CALENDAR} />
      <CalendarEvents
        events={events}
        constructOnSelectUrl={(c) => createLiveViewUrl(`/live/admin/products/${c.productId}/edit`)}
      />
    </>
  );
}
