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
import { PRODUCT_TYPE_DIGITAL, PRODUCT_TYPE_EVENT } from "@models/models";
import DigitalProductDetailWrapper from "@components/digital-product-detail-wrapper";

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
        {product.type_id === PRODUCT_TYPE_EVENT && (
          <EventProductDetailWrapper productId={product.id} />
        )}
        {product.type_id === PRODUCT_TYPE_DIGITAL && (
          <DigitalProductDetailWrapper productId={product.id} />
        )}
      </Suspense>
    </>
  );
}

export async function generateMetadata({ params }: any): Promise<Metadata> {
  return await generateMetadataBySlug(params.slug);
}
