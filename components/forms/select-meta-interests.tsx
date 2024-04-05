import { useLazySearchMetaInterestsQuery } from "@store/adsSlice";
import { AsyncMultiSelect } from "./async-multi-select";
import { MetaCity } from "@models/models";
import React from "react";

type SelectMetaCitiesProps = {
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
}: SelectMetaCitiesProps) {
  const [searchMetaInterests] = useLazySearchMetaInterestsQuery();

  async function search(search_string: string): Promise<MetaCity[]> {
    return await searchMetaInterests({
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
        getOptionLabel={(city: MetaCity) => city.name}
        getOptionValue={(city: MetaCity) => city.key}
        onChange={onChange}
        value={value}
        getValues={search}
        label={"Interests"}
      />
    </label>
  );
}
