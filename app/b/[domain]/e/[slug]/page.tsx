import { Metadata } from "next";
import Fallback from "@components/fallback";
import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  generateMetadataBySlug,
  getJsonLd,
  getTransformedProductBySlug,
} from "@utils/product-page-utils";
import JsonLd from "@components/json-ld";
import ProductDisplay from "@components/product-display";

export default async function Page({ params }: any) {
  console.log("in page tsx with ", params);
  const product = await getTransformedProductBySlug(params.slug);
  console.log("got the product ", product?.id);
  if (!product) {
    return notFound();
  }
  const jsonLd = getJsonLd(product);

  return (
    <>
      <JsonLd jsonLd={jsonLd} />
      <Suspense fallback={<Fallback />}>
        <ProductDisplay product={product} />
      </Suspense>
    </>
  );
}

export async function generateMetadata({ params }: any): Promise<Metadata> {
  return await generateMetadataBySlug(params.slug);
}
