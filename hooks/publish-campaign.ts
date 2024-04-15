import { useUpdateCampaignStatusMutation } from "../store/apiSlice";
import { toast } from "react-toastify";
import { toastOptions } from "../utils/toast-options";

export default function usePublishCampaign() {
  const [updateCampaignStatus] = useUpdateCampaignStatusMutation();

  const publishCampaign = async (campaignId: string) => {
    try {
      await updateCampaignStatus({
        id: campaignId,
        status: "running",
      }).unwrap();
    } catch (e: any) {
      toast.warning("Could not publish", toastOptions);
    }
  };

  return publishCampaign;
}
