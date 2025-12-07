import * as React from "react";
import SlugEntity from "@components/slug-entity";
import { Metadata } from "next";
import { getProductsBySlug } from "@utils/get-products-helpers";
import { generateSlugEntityMetadata } from "@utils/generate-metadata";

export default async function Page(props: any) {
  const params = await props.params;
  const { products, slugEntity } = await getProductsBySlug(params.slug);
  return <SlugEntity products={products} slugEntity={slugEntity} />;
}

export async function generateMetadata(props: any): Promise<Metadata> {
  const params = await props.params;
  return await generateSlugEntityMetadata(params.slug);
}
