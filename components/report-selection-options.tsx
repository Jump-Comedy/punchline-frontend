import React, {useEffect, useState} from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {Form, Formik} from "formik";
import {SelectInput} from "./forms/select-input";
import {REPORTING_TIME_INTERVALS, ReportingTimeIntervalValues} from "../utils/reference";
import dayjs from "dayjs";

export type ReportSelectionResults = {
    startAt: Date
    endAt: Date
    timePeriod: ReportingTimeIntervalValues
}
export default function ReportSelectionOptions({onChange, children}: {onChange: (values: ReportSelectionResults) => void, children?: React.ReactNode}) {

    const initialValues: ReportSelectionResults = {
        startAt: dayjs().subtract(1, "month").toDate(),
        endAt: new Date(),
        timePeriod: ReportingTimeIntervalValues.WEEKLY
    }
    useEffect(() => {
        onChange(initialValues)
    }, [onChange, initialValues]);
    const [dateRange, setDateRange] =
        useState<[Date | null, Date | null]>([initialValues.startAt, initialValues.endAt]);
    const [startDate, endDate] = dateRange;
    return (
        <div className={"w-64 bg-gray-100 p-4 rounded"}>
        <Formik initialValues={ initialValues } onSubmit={ (values) => {
            onChange({
                ...values,
                startAt: startDate as Date,
                endAt: endDate as Date,
                timePeriod: values.timePeriod
            })
        } }>{props => <Form>
        <div className={"flex flex-col gap-y-2"}>
            <div>
        <DatePicker
            className={"w-full"}
            selectsRange={true}
            startDate={startDate}
            endDate={endDate}
            onChange={(update) => {
                setDateRange(update);
            }}
            isClearable={true}
        />
            </div>
            <div>
                <SelectInput options={REPORTING_TIME_INTERVALS}
                             name={"timePeriod"}
                             optionValueField={"id"}
                             optionDisplayField={"name"}/>
            </div>
            {children !== undefined && children}
            <div>
                <button type={"submit"} className={"btn w-full btn-ghost btn-xs btn-outline"}>Apply</button>
            </div>

        </div>
        </Form>}</Formik>
        </div>
    )
}
