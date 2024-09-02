import CurrencyField from "@components/forms/currency-field";
import { TextInput } from "@components/forms/text-input";
import React from "react";

export default function PriceInput() {
  return (
    <div>
      <div className={"flex gap-2"}>
        <div>
          <CurrencyField name={"currency_code"} />
        </div>
        <div className={"w-32"}>
          <TextInput name={"amount"} label={"Price"} />
        </div>
      </div>
    </div>
  );
}
