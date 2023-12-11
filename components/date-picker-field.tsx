import DatePicker from "react-datepicker";
import * as React from "react";
import {FormikProps} from "formik";
import "react-datepicker/dist/react-datepicker.css";
type DatePickerFieldProps = {
    selected: Date | undefined | null
    name: string
    formProps: FormikProps<any>
    label: string
}
export default function DatePickerField(props: DatePickerFieldProps) {

    return <div className="form-control w-full max-w-xs">
        <div className={"text-sm mb-1"}>{props.label}</div>
        <DatePicker selected={props.selected} showTimeSelect autoComplete='off'
                    dateFormat={'MMM d, yyyy h:mm a'}
                    name={props.name}
                    onChange={(date: any) => {
                        props.formProps.setFieldValue(props.name, date)
                    }}
        />
    </div>
}