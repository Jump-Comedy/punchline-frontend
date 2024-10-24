import { useSendTestEmailMutation } from "@store/apiSlice";
import { useErrorHandler } from "@hooks/error-handler";

export default function useSendCampaignTestEmail() {
  const [sendTestEmail] = useSendTestEmailMutation();

  const sendCampaignTestEmail = useErrorHandler(
    async ({ email, campaign_id }: { email: string; campaign_id: string }) => {
      await sendTestEmail({
        campaignId: campaign_id,
        email,
      }).unwrap();
    },
    { successMessage: "Test email successfully sent" },
  );

  return { sendCampaignTestEmail };
}
