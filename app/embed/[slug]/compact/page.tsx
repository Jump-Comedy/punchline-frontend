import { getProductsByRegion } from "../../../../utils/get-products-by-region";
import * as React from "react";
import EmbeddedCompactList from "../../../../components/embedded-compact-list";

export default async function Page({ params }: any) {
  const { productsByRegion } = await getProductsByRegion(params.slug);
  return <EmbeddedCompactList productsByRegion={productsByRegion} />;
}
