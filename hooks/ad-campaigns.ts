import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { selectAccount } from "@store/account-slice";
import { AdPlatformCampaign } from "@models/models";
import { useLazyGetAdCampaignsQuery } from "@store/adsSlice";

export default function useAdCampaigns() {
  const account = useSelector(selectAccount);
  const [adCampaigns, setAdCampaigns] = useState<AdPlatformCampaign[]>();
  const [getAdCampaigns] = useLazyGetAdCampaignsQuery();
  const [render, setRender] = useState(0);
  useEffect(() => {
    if (!account) return;
    getAdCampaigns(account.id).then((r) => setAdCampaigns(r.data));
  }, [account, render]);

  return { adCampaigns, refetch: () => setRender((r) => r + 1) };
}
