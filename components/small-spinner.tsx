import React from "react";

export default function SmallSpinner() {
  return (
    <div className={"flex gap-x-2 items-center"}>
      <span className="loading loading-ring loading-md"></span>
      <span className="loading loading-ring loading-md"></span>
      <span className="loading loading-ring loading-md"></span>
    </div>
  );
}
