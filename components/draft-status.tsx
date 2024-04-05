import * as React from "react";

export default function DraftStatus({ status }: { status: string }) {
  return (
    <>
      {status === "draft" && (
        <span className={"badge badge-xs badge-warning p-2"}>Draft</span>
      )}
    </>
  );
}
