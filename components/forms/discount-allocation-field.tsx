import { SelectInput } from "@components/forms/select-input";
import * as React from "react";

export default function DiscountAllocationField({ name }: { name: string }) {
  return (
    <SelectInput
      label="How should the discount be applied?"
      className="select w-full select-bordered"
      name={name}
      optionValueField={"id"}
      optionDisplayField={"name"}
      options={[
        { id: "total", name: "Discount applied to order total" },
        {
          id: "item",
          name: "Discount applied to each ticket in order",
        },
      ]}
    />
  );
}
