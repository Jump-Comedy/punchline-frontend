import React from "react";
import { useField } from "formik";

export const SelectInput = ({
  label,
  secondaryLabel,
  textarea,
  options,
  defaultDisplay,
  defaultDisplayValue,
  optionDisplayField,
  optionValueField,
  additionalClassNames,
  required,
  ...props
}: any) => {
  const [field] = useField(props);
  return (
    <>
      <label>
        {label && (
          <div className="label">
            <span className={"label-text"}>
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
        )}
        <select
          className={`text-black select select-bordered ${additionalClassNames}`}
          {...field}
          {...props}
        >
          {defaultDisplay && (
            <option
              className={"text-black"}
              value={defaultDisplayValue ? defaultDisplayValue : ""}
            >
              {defaultDisplay}
            </option>
          )}
          {options.map((o: any) => (
            <option
              key={optionValueField ? o[optionValueField] : o}
              value={optionValueField ? o[optionValueField] : o}
            >
              {optionDisplayField &&
                typeof optionDisplayField === "string" &&
                o[optionDisplayField]}
              {optionDisplayField &&
                typeof optionDisplayField === "function" &&
                optionDisplayField(o)}
              {!optionDisplayField && o}
            </option>
          ))}
        </select>
        {secondaryLabel}
      </label>
    </>
  );
};
