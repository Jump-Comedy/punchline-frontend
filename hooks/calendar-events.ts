import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";
import {useEffect, useState} from "react";
import {CalendarEvent} from "../models/models";
import {useLazyGetEventsForCalendarQuery} from "../store/apiSlice";

export function useCalendarEvents() {
    const account = useSelector(selectAccount)
    const [events, setEvents] = useState<CalendarEvent[]>()
    const [getCalendarEvents] = useLazyGetEventsForCalendarQuery()

    useEffect(() => {
        if (!account) return
        getCalendarEvents(account.id).then(r => setEvents(r.data))
    }, [account]);

    return events
}
