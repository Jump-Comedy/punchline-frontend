"use client";
import "react-big-calendar/lib/css/react-big-calendar.css";
import { useCalendarEvents } from "@hooks/calendar-events";
import { PageNameNew } from "@components/page-name-new";
import Link from "next/link";
import { EventFilterTabs } from "@components/events-filter-tab";
import * as React from "react";
import { EventListFilterTypes } from "@models/models";
import CalendarEvents from "@components/calendar-events";
import { useDocumentTitle } from "usehooks-ts";

export default function Page() {
  const events = useCalendarEvents();
  useDocumentTitle("Event Calendar");

  if (!events) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Manage Events"}>
        <Link
          href={"/admin/events/create"}
          className={"btn btn-primary btn-sm sm:btn-md"}
        >
          Create Event
        </Link>
      </PageNameNew>

      <EventFilterTabs activeId={EventListFilterTypes.CALENDAR} />
      <CalendarEvents
        events={events}
        constructOnSelectUrl={(c) => `/admin/events/${c.productId}/edit`}
      />
    </>
  );
}
