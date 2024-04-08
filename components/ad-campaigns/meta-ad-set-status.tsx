import { useToastErrorHandler } from "@hooks/toast-error-handler";
import React from "react";
import { useUpdateMetaAdSetMutation } from "@store/adsSlice";

export default function MetaAdSetStatus({
  adPlatformAccountId,
  metaAdSetId,
  onSave,
  status,
}: {
  status: string;
  adPlatformAccountId: string;
  metaAdSetId: string;
  onSave: () => void;
}) {
  const [updateMetaAdSet] = useUpdateMetaAdSetMutation();

  const toggleStatus = useToastErrorHandler(async () => {
    await updateMetaAdSet({
      ad_platform_account_id: adPlatformAccountId,
      meta_ad_set_id: metaAdSetId,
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
