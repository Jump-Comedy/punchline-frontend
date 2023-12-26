import React, {useCallback, useEffect, useState} from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {Form, Formik} from "formik";
import {SelectInput} from "./forms/select-input";
import {
    DATE_RANGE_OPTIONS,
    DateRangeOptions,
    REPORTING_TIME_INTERVALS,
    ReportingTimeIntervalValues
} from "../utils/reference";
import dayjs from "dayjs";

export type ReportSelectionResults = {
    startAt: Date
    endAt: Date
    timePeriod: ReportingTimeIntervalValues
    dateRange: string
}

const initialValues: ReportSelectionResults = {
    startAt: dayjs().subtract(1, "month").toDate(),
    endAt: new Date(),
    timePeriod: ReportingTimeIntervalValues.WEEKLY,
    dateRange: DateRangeOptions.CUSTOM
}

function formatDateRange(start: Date, end: Date): string {
    const format = 'ddd MMM DD'
    return `${dayjs(start).format(format)} - ${dayjs(end).format(format)}`
}

export default function ReportSelectionOptions({onChange, children}: {onChange: (values: ReportSelectionResults) => void, children?: React.ReactNode}) {

    useEffect(() => {
        onChange(initialValues)
    }, []);

    const updateTimePeriod = useCallback((dateRange: string) => {
        let start = dayjs().toDate(), end = dayjs().toDate();
        if (dateRange === DateRangeOptions.TODAY.toString()) {
            start = dayjs().startOf("day").toDate()
            end = dayjs().endOf("day").toDate()
        } else if (dateRange === DateRangeOptions.YESTERDAY.toString()) {
            start = dayjs().subtract(1, "day").startOf("day").toDate()
            end = dayjs().subtract(1, "day").endOf("day").toDate()
        } else if (dateRange === DateRangeOptions.LAST_7_DAYS.toString()) {
            start = dayjs().subtract(7, "day").toDate();
        } else if (dateRange === DateRangeOptions.LAST_30_DAYS.toString()) {
            start = dayjs().subtract(30, "day").toDate()
        } else if (dateRange === DateRangeOptions.LAST_WEEK.toString()) {
            start = dayjs().subtract(1, "week").startOf("week").toDate()
            end = dayjs().subtract(1, "week").endOf("week").toDate()
        } else if (dateRange === DateRangeOptions.LAST_MONTH.toString()) {
            start = dayjs().subtract(1, "m").startOf("month").toDate()
            end = dayjs().subtract(1, "m").endOf("month").toDate()
        }
        setDateRange([start, end])
        if (dateRange !== DateRangeOptions.CUSTOM) {
            setDateRangeDisplay(formatDateRange(start, end))
        } else {
            setDateRangeDisplay("")
        }
    }, [])
    const [dateRange, setDateRange] =
        useState<[Date | null, Date | null]>([initialValues.startAt, initialValues.endAt]);

    const [dateRangeDisplay, setDateRangeDisplay] = useState("")
    const [startDate, endDate] = dateRange;
    return (
        <div className={"w-96 bg-gray-100 p-4 rounded"}>
        <Formik initialValues={ initialValues } onSubmit={ (values) => {
            onChange({
                ...values,
                startAt: startDate as Date,
                endAt: endDate as Date,
                timePeriod: values.timePeriod
            })
        } }>{props => <Form>
        <div className={"flex flex-col gap-y-2"}>
            <div className={"flex items-center gap-x-2"}>
                <div className={"flex flex-col"}>
                    <div className={"text-xs"}>Date Range</div>
                    <div>
                        <SelectInput
                            className={"text-xs"}
                            name={"dateRange"}
                            onChange={(e: any) => {
                                props.setFieldValue("dateRange", e.target.value)
                                updateTimePeriod(e.target.value)
                                }
                            }
                            optionValueField={"id"}
                            optionDisplayField={"name"}
                            options={DATE_RANGE_OPTIONS}/>
                    </div>
                </div>
                <div className={"flex flex-col w-full"}>
                    <div className={"text-xs"}>Dates</div>
                    {dateRangeDisplay === "" && <DatePicker
                        className={"w-full text-xs"}
                        selectsRange={true}
                        startDate={startDate}
                        endDate={endDate}
                        onChange={(update) => {
                            setDateRange(update);
                        }}
                        isClearable={true}
                    />}
                    {dateRangeDisplay && <div className={"text-sm"}>{dateRangeDisplay}</div>}
                </div>

            </div>
            <div className={"flex gap-x-2"}>
                <div className={"flex flex-col"}>
                    <div className={"text-xs"}>Group By</div>
                    <SelectInput options={REPORTING_TIME_INTERVALS}
                                 className={"text-xs"}
                                 name={"timePeriod"}
                                 optionValueField={"id"}
                                 optionDisplayField={"name"}/>
                </div>
                {children !== undefined && <div>{children}</div>}
            </div>

            <div>
                <button type={"submit"} className={"btn w-full btn-ghost btn-xs btn-outline"}>Apply</button>
            </div>

        </div>
        </Form>}</Formik>
        </div>
    )
}
