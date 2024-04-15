import { useGetCountriesQuery } from "../../store/apiSlice";
import { SelectInput } from "./select-input";
import * as React from "react";

export default function CountryField({ name = "country" }: { name?: string }) {
  const { data: countries } = useGetCountriesQuery();

  if (!countries) return <></>;
  return (
    <SelectInput
      label={"Country"}
      name={name}
      optionDisplayField="name"
      optionValueField="abbreviation"
      defaultDisplay="Choose country"
      options={countries}
    />
  );
}
