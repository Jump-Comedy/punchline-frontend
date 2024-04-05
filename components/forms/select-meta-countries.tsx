import {useLazySearchMetaCountriesQuery} from "@store/adsSlice";
import {AsyncMultiSelect} from "./async-multi-select";
import React from "react";
import {MetaCity, MetaCountry} from "@models/ad-campaigns";

type SelectMetaCountriesProps = {
  adPlatformAccountId: string;
  onChange: (val: any) => void;
  value?: any;
  label?: string;
};
export default function SelectMetaCountries({
  label,
  value,
  onChange,
  adPlatformAccountId,
}: SelectMetaCountriesProps) {
  const [searchMetaCountries] = useLazySearchMetaCountriesQuery();

  async function search(search_string: string): Promise<MetaCountry[]> {
    return await searchMetaCountries({
      search_string,
      ad_platform_account_id: adPlatformAccountId,
    }).unwrap();
  }
  return (
      <AsyncMultiSelect
        getOptionLabel={(country: MetaCountry) =>
        country.name
        }
        getOptionValue={(country: MetaCountry) => country.country_code}
        onChange={onChange}
        value={value}
        getValues={search}
        label={"Countries"}
      />
  );
}
