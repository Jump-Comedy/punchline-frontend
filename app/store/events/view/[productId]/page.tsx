import React from "react";
import { productTransformer } from "../../../../../transformers/getProduct";
import ProductDetail from "../../../../../components/product-detail";
import { Metadata } from "next";
import { generateProductMetadata } from "../../../../../utils/generate-metadata";
import { getProductById } from "../../../../../utils/get-products-by-region";

export default async function Page({ params }: any) {
  const product = await getData(params.productId);
  return <ProductDetail product={product} />;
}

async function getData(productId: string) {
  const product = await getProductById(productId);
  return productTransformer(product);
}

export async function generateMetadata({ params }: any): Promise<Metadata> {
  return await generateProductMetadata(params.productId);
}
