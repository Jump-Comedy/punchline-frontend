"use client"
import {Calendar, dayjsLocalizer} from 'react-big-calendar'
import dayjs from 'dayjs'
import 'react-big-calendar/lib/css/react-big-calendar.css';
import {useCalendarEvents} from "../../../../../hooks/calendar-events";
import EmptyListState from "../../../../../components/empty-list-state";
import {PageNameNew} from "../../../../../components/page-name-new";
import Link from "next/link";
import {EventFilterTabs} from "../../../../../components/events-filter-tab";
import * as React from "react";
import {CalendarEvent, EventListFilterTypes} from "../../../../../models/models";
import {useRouter} from "next/navigation";
dayjs.extend(require('dayjs/plugin/utc'))
dayjs.extend(require('dayjs/plugin/timezone'))

const localizer = dayjsLocalizer(dayjs)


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
            startAccessor={ (d: any) => {
                // @ts-ignore
                return dayjs.tz(dayjs.utc(d.start), d.timezone).toDate()}
        }
            endAccessor={ (d: any) => {
                // @ts-ignore
                return dayjs.tz(dayjs.utc(d.end), d.timezone).toDate()
            }
            }
            style={{ height: 500 }}
            timeslots={2}
            min={new Date(1972, 0, 1, 16, 0, 0)}
            max={new Date(1972, 0, 1, 23, 59, 59)}
            onSelectEvent={ (e: CalendarEvent) => router.push(`/admin/events/${e.productId}/edit`)}
        />}
        { (events && events.length === 0) && <EmptyListState list={events} message={"No events exist."}/>}
    </>
}
