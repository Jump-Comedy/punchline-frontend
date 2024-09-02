import React from "react";
import SmallSpinner from "@components/small-spinner";

export default function SubmitCancelActions({
  onCancel,
  submitLabel = "Create",
  submitting,
}: {
  onCancel: () => void;
  submitLabel?: string;
  submitting: boolean;
}) {
  return (
    <div>
      {submitting && (
        <div className="flex gap-x-2 justify-end">
          <SmallSpinner />
        </div>
      )}
      {!submitting && (
        <div className="flex gap-x-2 justify-end">
          <button type={"button"} className="btn" onClick={() => onCancel()}>
            Cancel
          </button>
          <button type={"submit"} className="btn btn-primary">
            {submitLabel}
          </button>
        </div>
      )}
    </div>
  );
}
