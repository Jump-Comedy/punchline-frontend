import { useUpdateMetaCampaignMutation } from "@store/adsSlice";
import React from "react";
import { useErrorHandler } from "@hooks/error-handler";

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

  const toggleStatus = useErrorHandler(
    async () => {
      await updateMetaCampaign({
        ad_platform_account_id: adPlatformAccountId,
        meta_campaign_id: metaCampaignId,
        field: "status",
        value: status === "ACTIVE" ? "PAUSED" : "ACTIVE",
      }).unwrap();
      onSave();
    },
    { showLoader: true, successMessage: "Status updated" },
  );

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
