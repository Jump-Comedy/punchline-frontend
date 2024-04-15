import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { selectAccount } from "@store/account-slice";
import { AdPlatformCampaign } from "@models/models";
import { useLazyGetAdCampaignsQuery } from "@store/adsSlice";

export default function useAdCampaigns() {
  const account = useSelector(selectAccount);
  const [adCampaigns, setAdCampaigns] = useState<AdPlatformCampaign[]>();
  const [getAdCampaigns] = useLazyGetAdCampaignsQuery();

  useEffect(() => {
    if (!account) return;
    getAdCampaigns(account.id).then((r) => setAdCampaigns(r.data));
  }, [account]);

  return { adCampaigns };
}
