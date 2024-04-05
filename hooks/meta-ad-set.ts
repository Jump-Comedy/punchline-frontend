import { useGetMetaAdSetQuery } from "@store/adsSlice";

export default function useMetaAdSet(
  ad_platform_account_id: string,
  meta_ad_set_id: string,
) {
  const { data: meta_ad_set, refetch } = useGetMetaAdSetQuery({
    ad_platform_account_id,
    meta_ad_set_id,
  });
  return { meta_ad_set, refetchMetaAdSet: () => refetch() };
}
