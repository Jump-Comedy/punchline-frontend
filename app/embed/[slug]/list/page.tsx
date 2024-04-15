import * as React from "react";
import EmbeddedProductList from "../../../../components/embedded-product-list";
import { getProductsByRegion } from "../../../../utils/get-products-by-region";

export default async function Page({ params }: any) {
  const { productsByRegion } = await getProductsByRegion(params.slug);
  return <EmbeddedProductList productsByRegion={productsByRegion} />;
}
