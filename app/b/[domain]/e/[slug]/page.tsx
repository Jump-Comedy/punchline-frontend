import { Metadata } from "next";
import Fallback from "@components/fallback";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import {
  generateMetadataBySlug,
  getJsonLd,
  getTransformedProductBySlug,
} from "@utils/product-page-utils";
import JsonLd from "@components/json-ld";
import EventProductDetailWrapper from "@components/event-product-detail-wrapper";

export default async function Page({ params }: any) {
  const product = await getTransformedProductBySlug(params.slug);
  if (!product) {
    return notFound();
  }
  const jsonLd = getJsonLd(product);

  return (
    <>
      <JsonLd jsonLd={jsonLd} />
      <Suspense fallback={<Fallback />}>
        <EventProductDetailWrapper productId={product.id} />
      </Suspense>
    </>
  );
}

export async function generateMetadata({ params }: any): Promise<Metadata> {
  return await generateMetadataBySlug(params.slug);
}
