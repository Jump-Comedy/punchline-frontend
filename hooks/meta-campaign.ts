import { useGetMetaCampaignQuery } from "@store/adsSlice";

export default function useMetaCampaign(meta_ad_platform_campaign_id: string) {
  const { data: meta_campaign, refetch } = useGetMetaCampaignQuery(
    meta_ad_platform_campaign_id,
  );
  return { meta_campaign, refetchMetaCampaign: () => refetch() };
}
