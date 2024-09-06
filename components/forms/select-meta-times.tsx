import DatePicker from "react-datepicker";
import React from "react";
import { FormikProps } from "formik";
import "react-datepicker/dist/react-datepicker.css";

export default function SelectMetaTimes({
  props,
}: {
  props: FormikProps<any>;
}) {
  return (
    <div className={"flex gap-y-2 bg-gray-100 flex-col p-2"}>
      <div className={"label-text"}>Campaign Duration</div>
      <div className={"flex gap-x-2"}>
        <div className={"flex flex-col gap-y-2"}>
          <div className={"label-text"}>Start Time</div>
          <DatePicker
            onChange={(date: any) => {
              props.setFieldValue(`start_time`, date);
            }}
            showTimeSelect={true}
            selected={props.values.start_time}
            name={"start_time"}
            dateFormat={"MMM d, yyyy h:mm a"}
            className={"input input-bordered"}
          />
        </div>

        <div className={"flex flex-col gap-y-2"}>
          <div className={"label-text"}>End Time</div>
          <DatePicker
            onChange={(date: any) => {
              props.setFieldValue(`end_time`, date);
            }}
            showTimeSelect={true}
            selected={props.values.end_time}
            name={"end_time"}
            dateFormat={"MMM d, yyyy h:mm a"}
            className={"input input-bordered"}
          />
        </div>
      </div>
    </div>
  );
}
