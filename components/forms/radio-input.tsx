import React from "react";
import { useField } from "formik";

export const RadioInput = ({ label, ...props }: any) => {
  const [field] = useField(props);
  return (
    <>
      {label && (
        <label className="label cursor-pointer">
          <div className={"flex gap-x-2 items-center"}>
            <input className={"radio"} type={"radio"} {...field} {...props} />{" "}
            <span className="label-text">{label}</span>
          </div>
        </label>
      )}
    </>
  );
};
