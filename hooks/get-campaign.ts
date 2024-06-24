import { useEffect, useState } from "react";
import { Campaign } from "../models/models";
import { useLazyGetCampaignQuery } from "../store/apiSlice";
import toast from "react-hot-toast";

export default function useCampaign(campaignId: string) {
  const [campaign, setCampaign] = useState<Campaign>();
  const [getCampaign] = useLazyGetCampaignQuery();

  useEffect(() => {
    const load = async () => {
      try {
        setCampaign(await getCampaign(campaignId).unwrap());
      } catch (e: any) {
        toast.error("Could not load campaign ");
      }
    };
    if (campaignId) {
      load();
    }
  }, []);

  return campaign;
}
