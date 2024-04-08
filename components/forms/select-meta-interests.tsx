import { useLazySearchMetaInterestsQuery } from "@store/adsSlice";
import { AsyncMultiSelect } from "./async-multi-select";
import React from "react";
import { MetaInterest } from "@models/ad-campaigns";

type SelectMetaInterestsProps = {
  adPlatformAccountId: string;
  onChange: (val: any) => void;
  value?: any;
  label?: string;
};
export default function SelectMetaInterests({
  label,
  value,
  onChange,
  adPlatformAccountId,
}: SelectMetaInterestsProps) {
  const [searchMetaInterests] = useLazySearchMetaInterestsQuery();

  async function search(search_string: string): Promise<MetaInterest[]> {
    if (!search_string || search_string.length < 3) return [];
    return await searchMetaInterests({
      search_string,
      ad_platform_account_id: adPlatformAccountId,
    }).unwrap();
  }
  return (
    <AsyncMultiSelect
      getOptionLabel={(interest: MetaInterest) => interest.name}
      getOptionValue={(interest: MetaInterest) => interest.id}
      onChange={onChange}
      value={value}
      getValues={search}
      label={label === undefined ? "Interests" : label}
    />
  );
}
