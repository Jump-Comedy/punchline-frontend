import { useLazySearchMetaCitiesQuery } from "../../store/adsSlice";
import { AsyncMultiSelect } from "./async-multi-select";
import { MetaCity } from "../../models/models";
import React from "react";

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
    <label className={"form-control"}>
      {label && (
        <div className={"label"}>
          <span className="label-text">{label}</span>
        </div>
      )}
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
    </label>
  );
}
