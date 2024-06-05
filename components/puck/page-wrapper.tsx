"use client";
import { Render } from "@measured/puck";
import config from "@components/puck/page-builder/config";
import React from "react";
import { Page } from "@models/models";

export default function PageWrapper({ page }: { page: Page }) {
  console.log("in page wrapper");
  console.log("page is ", JSON.stringify(page, null, 2));
  return (
    <div>
      <Render
        config={config}
        data={structuredClone(page).editor_content as any}
      />
    </div>
  );
}
