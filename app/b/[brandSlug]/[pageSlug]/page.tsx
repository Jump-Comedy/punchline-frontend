"use client";
import { useGetPageBySlugsQuery } from "@store/adsSlice";
import { Render } from "@measured/puck";
import React from "react";
import config from "@components/puck/page-builder/config";

export default function Page({ params }: any) {
  const { data: page } = useGetPageBySlugsQuery({
    brand_slug: params.brandSlug,
    page_slug: params.pageSlug,
  });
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
