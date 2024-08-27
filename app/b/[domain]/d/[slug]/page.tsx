import { getProductBySlug } from "@utils/get-products-helpers";
import { Suspense } from "react";
import Fallback from "@components/fallback";
import DigitalProductDetailWrapper from "@components/digital-product-detail-wrapper";

export default async function Page({ params }: any) {
  const product = await getProductBySlug(params.slug);

  if (!product) return <div>Product not found</div>;
  return (
    <>
      <Suspense fallback={<Fallback />}>
        <DigitalProductDetailWrapper productId={product.id} />
      </Suspense>
    </>
  );
}
