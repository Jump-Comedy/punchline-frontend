import useMetaAdSet from "@hooks/meta-ad-set";
import React from "react";

export default function MetaAdSetMini({
  metaAdSetId,
  adPlatformAccountId,
}: {
  metaAdSetId: string;
  adPlatformAccountId: string;
}) {
  const { meta_ad_set } = useMetaAdSet(adPlatformAccountId, metaAdSetId);
  if (!meta_ad_set) return <div>Loading...</div>;
  return <div className={"bg-gray-100 p-2 rounded"}>You are creating an ad for the Ad Set <span className={"font-bold"}>{meta_ad_set.name} ({meta_ad_set.id})</span>.
    Ads are created by creating Ad Creatives (e.g., images, videos) and then
    clicking the <span className={"font-semibold"}>Use to Create Ad</span>{" "}
    button next to the creative. Once created, the ads show up under{" "}
    <span className={"font-semibold"}>Ad Sets & Ads</span> tab.

  </div>;
}
