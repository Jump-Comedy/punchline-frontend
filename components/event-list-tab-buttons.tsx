"use client";
import React from "react";
import { usePathname } from "next/navigation";
export default function EventListTabButtons({
  basePath,
}: {
  basePath: string;
}) {
  const isPast = usePathname().endsWith("/past");
  return (
    <div className="tabs tabs-bordered mb-6">
      <a
        href={`/x${basePath}`}
        className={`tab tab-lg tab-bordered ${isPast ? "" : "tab-active"}`}
      >
        Upcoming
      </a>
      <a
        href={`/x${basePath}/past`}
        className={`tab tab-lg tab-bordered ${isPast ? "tab-active" : ""}`}
      >
        Past
      </a>
    </div>
  );
}
