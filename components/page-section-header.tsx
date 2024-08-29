import * as React from "react";

export default function PageSectionHeader({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={"flex justify-between  bg-gray-200 p-2 rounded mb-2"}>
      <h2 className={"text-xl font-bold"}>{title}</h2>
      <div className={"flex gap-x-2 items-center"}>
        <div>{children}</div>
      </div>
    </div>
  );
}
