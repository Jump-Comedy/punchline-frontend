import {CalendarEvent, Product} from "../models/models";
import dayjs from "dayjs";
import {SHOWTIME_FORMAT_STORED} from "./date";
dayjs.extend(require('dayjs/plugin/utc'))
export function convertProductsToCalendarEvents(products: Product[]): CalendarEvent[] {
    return products.flatMap(p => p.variants.map(v => {
        // @ts-ignore
        return { end: dayjs.utc(v.startsAtUtc).add(2, "h").toDate(),
            title: p.title,
            timezone: p.venueArrangement.venue.timezone,
            start: v.startsAtUtc,
            startTime: dayjs(v.startsAt, SHOWTIME_FORMAT_STORED).format("h:mm A"),
            productId: p.id,
            thumbnail: p.thumbnail as string,
            handle: p.handle as string
        }
    }))
}
