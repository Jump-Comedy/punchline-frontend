import React from "react";
import { amplifyGet } from "@utils/fetch";
import { Page } from "@models/models";
import PageWrapper from "@components/puck/page-wrapper";
import { Metadata } from "next";

export default async function MyPage(props: any) {
  const params = await props.params;
  const page = await getPage(
    decodeURIComponent(params.domain),
    decodeURIComponent(params.pageSlug),
  );
  return <PageWrapper page={page} />;
}

async function getPage(brandSlug: string, pageSlug: string): Promise<Page> {
  const res = await amplifyGet(
    `/store/pages?brand_slug=${brandSlug}&page_slug=${pageSlug}`,
  );
  return res.data;
}

export async function generateMetadata(props0: any): Promise<Metadata> {
  const params = await props0.params;
  const page = await getPage(
    decodeURIComponent(params.domain),
    params.pageSlug,
  );
  return {
    title: (page.editor_content as any)?.root?.props?.title,
    description: (page.editor_content as any)?.root?.props?.description,
    keywords: (page.editor_content as any)?.root?.props?.keywords,
    openGraph: {
      images: [
        {
          url: page.brand?.share_thumbnail
            ? page.brand?.share_thumbnail
            : page.brand?.thumbnail,
        },
      ],
    },
  };
}
