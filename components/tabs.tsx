"use client";
import Link from "next/link";

type TabsProps = {
  tabs: Tab[];
};

export type Tab = {
  id?: string;
  href: string;
  active?: boolean;
  name: string;
  icon?: React.ReactNode;
};

export default function Tabs({ tabs }: TabsProps) {
  return (
    <div
      role="tablist"
      className="tabs tabs-border my-4 overflow-x-auto whitespace no-wrap"
    >
      {tabs.map((tab) => (
        <Link
          key={tab.name}
          href={tab.href}
          role="tab"
          className={`tab ${tab.active ? "tab-active" : ""}`}
        >
          {tab.name}
        </Link>
      ))}
    </div>
  );
}
