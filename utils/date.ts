import dayjs from "dayjs";

export const toShowtime = (fullDateString: string): string => {
    if (!fullDateString) return "";
    return dayjs(fullDateString).format('MMM D, h:mm A')
}