import useMetaAdSet from "@hooks/meta-ad-set";

export default function MetaAdSetMini({
  metaAdSetId,
  adPlatformAccountId,
}: {
  metaAdSetId: string;
  adPlatformAccountId: string;
}) {
  const { meta_ad_set } = useMetaAdSet(adPlatformAccountId, metaAdSetId);
  if (!meta_ad_set) return <div>Loading...</div>;
  return <div>{meta_ad_set.id}</div>;
}
