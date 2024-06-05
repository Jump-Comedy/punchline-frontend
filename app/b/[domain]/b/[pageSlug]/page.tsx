import React from "react";
import { amplifyGet } from "@utils/fetch";
import { Page } from "@models/models";
import PageWrapper from "@components/puck/page-wrapper";
import { Metadata } from "next";

export default async function MyPage({ params }: any) {
  const page = await getPage(
    decodeURIComponent(params.domain),
    decodeURIComponent(params.pageSlug),
  );
  console.log("Got page as ", page);
  return <PageWrapper page={page} />;
}

async function getPage(brandSlug: string, pageSlug: string): Promise<Page> {
  const res = await amplifyGet(
    `/store/pages?brand_slug=${brandSlug}&page_slug=${pageSlug}`,
  );
  console.log("Got data as ", res.data);
  return res.data;
}

export async function generateMetadata({ params }: any): Promise<Metadata> {
  const page = await getPage(
    decodeURIComponent(params.domain),
    params.pageSlug,
  );
  return {
    title: (page.editor_content as any)?.root?.title,
    description: (page.editor_content as any)?.root?.description,
  };
}
