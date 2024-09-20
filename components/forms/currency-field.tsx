import { useGetCurrenciesQuery } from "../../store/apiSlice";
import { SelectInput } from "./select-input";
import * as React from "react";
import { useEffect, useState } from "react";
import { Currency } from "@models/models";

export default function CurrencyField({
  name = "currencyCode",
  label = "Currency",
}: {
  name?: string;
  label?: string;
}) {
  const { data: currencies = [] } = useGetCurrenciesQuery();
  const [activeCurrencies, setActiveCurrencies] = useState<Currency[]>();
  useEffect(() => {
    if (!currencies) return;
    setActiveCurrencies(
      currencies.filter(
        (c) => c.code === "usd" || c.code === "gbp" || c.code === "cad",
      ),
    );
  }, [currencies]);

  if (!activeCurrencies) return <></>;
  return (
    <SelectInput
      label={label}
      name={name}
      optionDisplayField="name"
      optionValueField="code"
      defaultDisplay="Choose Currency"
      options={activeCurrencies}
    />
  );
}
