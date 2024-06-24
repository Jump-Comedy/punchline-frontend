import toast from "react-hot-toast";
import { useUpdateCampaignStatusMutation } from "../store/apiSlice";

export default function usePublishCampaign() {
  const [updateCampaignStatus] = useUpdateCampaignStatusMutation();

  const publishCampaign = async (campaignId: string) => {
    try {
      await updateCampaignStatus({
        id: campaignId,
        status: "running",
      }).unwrap();
    } catch (e: any) {
      toast.error("Could not publish");
    }
  };

  return publishCampaign;
}
