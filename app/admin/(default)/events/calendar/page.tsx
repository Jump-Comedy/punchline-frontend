"use client"
import {Calendar, dayjsLocalizer} from 'react-big-calendar'
import dayjs from 'dayjs'
import 'react-big-calendar/lib/css/react-big-calendar.css';
import {useCalendarEvents} from "../../../../../hooks/calendar-events";
import {PageNameNew} from "../../../../../components/page-name-new";
import Link from "next/link";
import {EventFilterTabs} from "../../../../../components/events-filter-tab";
import * as React from "react";
import {CalendarEvent, EventListFilterTypes} from "../../../../../models/models";
import {useRouter} from "next/navigation";
import EmptyListState from "../../../../../components/empty-list-state";
import Image from "next/image";

dayjs.extend(require('dayjs/plugin/utc'))
dayjs.extend(require('dayjs/plugin/timezone'))

const EventDisplay = ({event}: {event: CalendarEvent}) => {
    return <div className={"flex gap-x-1"}>
        <Image className={"rounded"} src={event.thumbnail} alt={event.title} width={30} height={30}/>
        <div className={"text-sm text-color: white"}>{event.title}</div>
    </div>
}
const localizer = dayjsLocalizer(dayjs)
function fromUtcToTimezoneDate(str: string, timezone: string): Date {
    // @ts-ignore
    const tzDate = dayjs(str).tz(timezone)
    return new Date(tzDate.year(), tzDate.month(), tzDate.date(), tzDate.hour(), tzDate.minute())
}

export default function Page() {

    const events = useCalendarEvents()
    const router = useRouter()

    if (!events) return <div>Loading...</div>
    return <>
        <PageNameNew title={"Manage Events"}>
            <Link href={"/admin/events/create"} className={"btn btn-primary btn-sm sm:btn-md"}>Create Event</Link>
        </PageNameNew>

        <EventFilterTabs activeId={EventListFilterTypes.CALENDAR}/>
        {events && events.length !== 0 && <Calendar
            localizer={localizer}
            events={events}
            startAccessor={
                (d: any) => fromUtcToTimezoneDate(d.start, d.timezone)
            }
            endAccessor={
                (d: any) => fromUtcToTimezoneDate(d.end, d.timezone)
            }
            components={ {event: EventDisplay}}
            style={{ height: 500 }}
            timeslots={2}
            min={new Date(1972, 0, 1, 16, 0, 0)}
            max={new Date(1972, 0, 1, 23, 59, 59)}
            onSelectEvent={ (e: CalendarEvent) => router.push(`/admin/events/${e.productId}/edit`)}
        />}
        { (events && events.length === 0) && <EmptyListState list={events} message={"No events exist."}/>}
    </>
}
