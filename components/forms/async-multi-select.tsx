import React from "react";

import AsyncSelect from "react-select/async";

type AsyncMultiSelectProps = {
  getValues: (query: string) => Promise<any[]>;
  label: string;
  getOptionLabel: (v: any) => string;
  getOptionValue: (v: any) => string;
  onChange: (v: any) => void;
  value?: any;
};
export function AsyncMultiSelect({
  value,
  onChange,
  getValues,
  label,
  getOptionLabel,
  getOptionValue,
}: AsyncMultiSelectProps) {
  return (
    <div className={"form-control"}>
      <div className={"label"}>
        <span className={"label-text"}>{label}</span>
      </div>
      <AsyncSelect
        isMulti
        cacheOptions
        getOptionLabel={getOptionLabel}
        getOptionValue={getOptionValue}
        defaultOptions
        value={value}
        onChange={onChange}
        loadOptions={getValues}
      />
    </div>
  );
}
