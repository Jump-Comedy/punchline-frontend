import {
  imageOptions,
  ImageProps,
} from "@components/puck/page-builder/formatting/image-options";
import SmallInput from "@components/puck/page-builder/components/small-input";
import React from "react";

export default function SelectImageOptions({
  values,
  onChange,
}: {
  values: ImageProps;
  onChange: any;
}) {
  console.log("values ", values);
  return (
    <div className={"flex flex-col gap-y-6"}>
      <div className={"flex flex-col gap-y-2"}>
        <div className={"text-gray-400 text-xs"}>Width</div>
        <div>
          <SmallInput
            value={values?.width}
            name={"width"}
            onChange={(value) => {
              onChange({ ...values, width: value });
            }}
          />
        </div>
      </div>
      <div className={"flex flex-col gap-y-2"}>
        <div className={"text-gray-400 text-xs"}>Rounding</div>
        <div>
          <select
            onChange={(e) => {
              onChange({ ...values, rounding: e.target.value });
            }}
          >
            {imageOptions.map((o) => (
              <option
                selected={o.value === values?.rounding}
                key={o.value}
                value={o.value}
              >
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
