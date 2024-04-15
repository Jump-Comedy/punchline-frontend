import React from "react";

export default function LabelAndValue({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className={"flex flex-col"}>
      <div className={"text-gray-500 text-xs"}>{label}</div>
      <div className={"text-lg font-semibold"}>{children}</div>
    </div>
  );
}
