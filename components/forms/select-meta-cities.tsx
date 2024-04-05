import { useLazySearchMetaCitiesQuery } from "../../store/adsSlice";
import { AsyncMultiSelect } from "./async-multi-select";
import React from "react";
import {MetaCity} from "@models/ad-campaigns";

type SelectMetaCitiesProps = {
  adPlatformAccountId: string;
  onChange: (val: any) => void;
  value?: any;
  label?: string;
};
export default function SelectMetaCities({
  label,
  value,
  onChange,
  adPlatformAccountId,
}: SelectMetaCitiesProps) {
  const [searchMetaCities] = useLazySearchMetaCitiesQuery();

  async function search(search_string: string): Promise<MetaCity[]> {
    return await searchMetaCities({
      search_string,
      ad_platform_account_id: adPlatformAccountId,
    }).unwrap();
  }
  return (
      <AsyncMultiSelect
        getOptionLabel={(city: MetaCity) =>
          `${city.name}, ${city.region}, ${city.country_code}`
        }
        getOptionValue={(city: MetaCity) => city.key}
        onChange={onChange}
        value={value}
        getValues={search}
        label={"Cities"}
      />
  );
}
