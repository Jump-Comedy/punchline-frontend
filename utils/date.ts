import dayjs from "dayjs";

export const SHOWTIME_FORMAT = 'MMM D, YYYY h:mm A'

export const toShowtime = (fullDateString: string): string => {
    if (!fullDateString) return "";
    return fullDateString
}

export const formatDate = (fullDateString: string): string => {
    return dayjs(fullDateString).format('MMM D, YYYY h:mm A')
}