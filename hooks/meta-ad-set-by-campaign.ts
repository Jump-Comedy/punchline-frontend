import { useGetMetaAdSetQuery } from "@store/adsSlice";

export default function useMetaAdSetByCampaign(
    ad_platform_campaign_id: string,
  meta_ad_set_id: string,
) {
  const { data: meta_ad_set, refetch } = useGetMetaAdSetQuery({
    ad_platform_campaign_id,
    meta_ad_set_id,
  });
  return { meta_ad_set, refetchMetaAdSet: () => refetch() };
}
