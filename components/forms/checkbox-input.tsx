import React from "react";
import { useField } from "formik";

export const CheckboxInput = ({
  label,
  required,
  labelClassNames,
  isToggle,
  ...props
}: any) => {
  const [field] = useField(props);
  return (
    <>
      {label && (
        <label className="label cursor-pointer">
          <div className={"flex gap-x-2 items-center"}>
            <input
              className={isToggle ? "toggle toggle-success" : "checkbox"}
              type={"checkbox"}
              {...field}
              {...props}
            />{" "}
            <span
              className={`label-text ${labelClassNames ? labelClassNames : ""}`}
            >
              {label}{" "}
              {required ? (
                <span>
                  <sup className={"text-red-600 font-bold"}>*</sup>
                </span>
              ) : (
                ""
              )}
            </span>
          </div>
        </label>
      )}
    </>
  );
};
