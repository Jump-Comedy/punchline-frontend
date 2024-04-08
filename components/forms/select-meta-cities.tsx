import { useLazySearchMetaCitiesQuery } from "../../store/adsSlice";
import { AsyncMultiSelect } from "./async-multi-select";
import React from "react";
import { MetaCity } from "@models/ad-campaigns";
import { getOptionLabel } from "react-select/dist/declarations/src/builtins";

type SelectMetaCitiesProps = {
  adPlatformAccountId: string;
  onChange: (val: any) => void;
  getOptionLabel?: (option: MetaCity) => string;
  value?: any;
  label?: string;
};
export default function SelectMetaCities({
  label,
  value,
  onChange,
  adPlatformAccountId,
  getOptionLabel,
}: SelectMetaCitiesProps) {
  const [searchMetaCities] = useLazySearchMetaCitiesQuery();

  async function search(search_string: string): Promise<MetaCity[]> {
    if (!search_string || search_string.length < 3) return [];
    return await searchMetaCities({
      search_string,
      ad_platform_account_id: adPlatformAccountId,
    }).unwrap();
  }
  return (
    <AsyncMultiSelect
      getOptionLabel={
        getOptionLabel
          ? getOptionLabel
          : (city: MetaCity) => `${city.name}, ${city.region}`
      }
      getOptionValue={(city: MetaCity) => city.key}
      onChange={onChange}
      value={value}
      getValues={search}
      label={label === undefined ? "Cities" : label}
    />
  );
}
