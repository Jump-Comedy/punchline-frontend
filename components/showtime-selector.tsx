import DatePicker from "react-datepicker";
import * as React from "react";
import { useState } from "react";
import "react-datepicker/dist/react-datepicker.css";

type ShowtimeSelectorProps = {
  onChange: (date: Date) => void;
  selected?: Date | null;
};
export default function ShowtimeSelector({
  selected,
  onChange,
}: ShowtimeSelectorProps) {
  const [date, setDate] = useState(selected);
  return (
    <>
      <DatePicker
        selected={date}
        showTimeSelect
        autoComplete="off"
        dateFormat={"MMM d, yyyy h:mm a"}
        name={`value`}
        timeIntervals={15}
        className={"input input-bordered"}
        onChange={(date: Date) => {
          setDate(date);
          onChange(date);
        }}
      />
    </>
  );
}
