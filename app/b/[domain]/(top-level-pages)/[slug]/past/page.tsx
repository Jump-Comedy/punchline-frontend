import { getProductsBySlug } from "@utils/get-products-helpers";
import React from "react";
import SlugEntity from "@components/slug-entity";
import { Metadata } from "next";
import { generateSlugEntityMetadata } from "@utils/generate-metadata";

export default async function Page({ params }: any) {
  const { products, slugEntity } = await getProductsBySlug(params.slug, {
    show_past_only: true,
  });
  return <SlugEntity products={products} slugEntity={slugEntity} />;
}

export async function generateMetadata({ params }: any): Promise<Metadata> {
  return await generateSlugEntityMetadata(params.slug);
}
