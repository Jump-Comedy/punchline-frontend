import { useToastErrorHandler } from "@hooks/toast-error-handler";
import { useUpdateMetaCampaignMutation } from "@store/adsSlice";
import React from "react";

export default function MetaCampaignStatus({
  adPlatformAccountId,
  metaCampaignId,
  status,
  onSave,
}: {
  adPlatformAccountId: string;
  metaCampaignId: string;
  status: string;
  onSave: () => void;
}) {
  const [updateMetaCampaign] = useUpdateMetaCampaignMutation();

  const toggleStatus = useToastErrorHandler(async () => {
    await updateMetaCampaign({
      ad_platform_account_id: adPlatformAccountId,
      meta_campaign_id: metaCampaignId,
      field: "status",
      value: status === "ACTIVE" ? "PAUSED" : "ACTIVE",
    }).unwrap();
    onSave();
  }, "Status updated");

  return (
    <>
      <input
        type="checkbox"
        onClick={() => {
          toggleStatus();
        }}
        className="toggle toggle-success"
        checked={status === "ACTIVE"}
      />
    </>
  );
}
