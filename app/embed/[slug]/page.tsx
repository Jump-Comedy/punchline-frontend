import * as React from "react";
import EmbeddedStore from "../../../components/embedded-store";
import { getProductsByRegion } from "../../../utils/get-products-by-region";

export default async function Page({ params }: any) {
  const { productsByRegion } = await getProductsByRegion(params.slug);
  return <EmbeddedStore productsByRegion={productsByRegion} />;
}
