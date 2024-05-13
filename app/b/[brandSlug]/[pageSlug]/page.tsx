"use client";
import { useGetPageBySlugQuery } from "@store/adsSlice";
import { Render } from "@measured/puck";
import React from "react";
import config from "@components/puck/page-builder/config";

export default function Page({ params }: any) {
  const { data: page } = useGetPageBySlugQuery(params.pageSlug);
  if (!page) return <div>Loading...</div>;
  return (
    <div>
      <Render
        config={config}
        data={structuredClone(page).editor_content as any}
      />
    </div>
  );
}
