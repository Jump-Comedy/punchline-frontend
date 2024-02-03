import {CalendarEvent} from "../models/models";
import {Calendar, dayjsLocalizer} from "react-big-calendar";
import EmptyListState from "./empty-list-state";
import * as React from "react";
import Image from "next/image";
import dayjs from "dayjs";
import {useRouter} from "next/navigation";
import 'react-big-calendar/lib/css/react-big-calendar.css';
import {isMobile} from 'react-device-detect';
import Link from "next/link";

dayjs.extend(require('dayjs/plugin/utc'))
dayjs.extend(require('dayjs/plugin/timezone'))

type CalendarEventsProps = {
    events: CalendarEvent[]
    constructOnSelectUrl: (c: CalendarEvent) => string
}

const EventDisplay = ({event}: {event: CalendarEvent}) => {
    return <div className={"flex gap-x-1 items-center"}>
        <Image className={"hidden md:block rounded"} src={event.thumbnail} alt={event.title} width={30} height={30}/>
        <div className={"text-sm text-blue-800 font-bold hover:cursor-pointer"}>{event.title}</div>
    </div>
}
const EventDisplayMonth = ({event}: {event: CalendarEvent}) => {
    return <div>
        <Image className={"hidden md:block float-right p-0"} src={event.thumbnail} alt={event.title} width={30} height={30}/>
        <div className={"text-xs text-white whitespace-normal"}>
            <div className={"font-bold"}>{event.startTime}</div>
            <div>{event.title}</div>
        </div>
    </div>
}
const localizer = dayjsLocalizer(dayjs)
function fromUtcToTimezoneDate(str: string, timezone: string): Date {
    // @ts-ignore
    const tzDate = dayjs(str).tz(timezone)
    return new Date(tzDate.year(), tzDate.month(), tzDate.date(), tzDate.hour(), tzDate.minute())
}

export default function CalendarEvents({events, constructOnSelectUrl}: CalendarEventsProps) {
    const router = useRouter()

    return <>

        <div className={"md:hidden"}>
            {events && events.map(p => <React.Fragment key={p.handle}>
                <div className={"flex flex-col"}>
                    <div className={"flex"}>
                        <div className="avatar indicator">
                            <div className="w-24 rounded">
                                {p.thumbnail && <Image src={p.thumbnail} alt={p.title} width={100} height={100}/>}
                            </div>
                        </div>
                        <div className={"flex flex-col p-2 gap-2"}>
                            <div>
                                <Link className={"text-blue-700 text-sm font-bold"} href={`/e/${p.handle}`}>{p.title}</Link>
                            </div>
                            <div className={"text-xs text-gray-500"}>
                                {p.startTime}
                            </div>
                        </div>
                    </div>
                </div>
                <div className={"divider my-0.5"}/>
            </React.Fragment>)}
        </div>

        <div className={"hidden md:block"}>{events && events.length !== 0 && <div style={ {minHeight: 1000} }><Calendar
            localizer={localizer}
            events={events}
            startAccessor={
                (d: any) => fromUtcToTimezoneDate(d.start, d.timezone)
            }
            endAccessor={
                (d: any) => fromUtcToTimezoneDate(d.end, d.timezone)
            }
            components={ {event: EventDisplay, month: {event: EventDisplayMonth}} }
            style={{ height: 500 }}
            timeslots={2}
            defaultView={isMobile ? "agenda" : "month"}
            min={new Date(1972, 0, 1, 16, 0, 0)}
            max={new Date(1972, 0, 1, 23, 59, 59)}
            onSelectEvent={ (e: CalendarEvent) => router.push(constructOnSelectUrl(e))}

        /></div>}
        { (events && events.length === 0) && <EmptyListState list={events} message={"No events exist."}/>}
        </div>
    </>

}
