import { useGetProvincesQuery } from "../../store/apiSlice";
import { SelectInput } from "./select-input";
import * as React from "react";

export default function ProvincesField({
  name = "province",
}: {
  name?: string;
}) {
  const { data: provinces } = useGetProvincesQuery();

  if (!provinces) return <></>;
  return (
    <SelectInput
      label={"Province/State"}
      name={name}
      optionDisplayField="name"
      optionValueField="abbreviation"
      defaultDisplay="Choose province/state"
      options={provinces}
    />
  );
}
