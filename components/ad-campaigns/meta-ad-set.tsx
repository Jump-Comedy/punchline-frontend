import LabelAndValue from "@components/label-and-value";
import React from "react";
import useMetaAdSet from "@hooks/meta-ad-set";

export default function MetaAdSet({
  metaAdSetId,
  adPlatformAccountId,
}: {
  metaAdSetId: string;
  adPlatformAccountId: string;
}) {
  const { meta_ad_set } = useMetaAdSet(adPlatformAccountId, metaAdSetId);

  if (!meta_ad_set) return <div>Loading...</div>;
  return (
    <>
      <div className="flex gap-4 bg-gray-100 rounded-xl p-4 w-fit">
        <div className={"flex flex-col gap-4"}>
          <LabelAndValue label={"ID"}>{meta_ad_set.id}</LabelAndValue>
          <LabelAndValue label={"Billing Event"}>
            {meta_ad_set.billing_event}
          </LabelAndValue>
          <LabelAndValue label={"Daily Budget"}>
            {meta_ad_set.daily_budget}
          </LabelAndValue>
          <LabelAndValue label={"Status"}>{meta_ad_set.status}</LabelAndValue>
        </div>
        <div className={"flex flex-col gap-4"}>
          <LabelAndValue label={"Cities"}>
            {meta_ad_set.targeting.geo_locations?.cities?.map(
              (c: any) => `${c.name}, ${c.country}`,
            )}
          </LabelAndValue>
          <LabelAndValue label={"Interests"}>
            {meta_ad_set.targeting.interests?.map(
                (c: any) => `${c.name}`,
            )}
          </LabelAndValue>
          <LabelAndValue label={"Platforms"}>
            {meta_ad_set.targeting.publisher_platforms.join(", ")}
          </LabelAndValue>
        </div>
      </div>
    </>
  );
}
