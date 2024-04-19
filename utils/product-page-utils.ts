import { Product } from "@models/models";
import {
  getProductBySlug,
  getProductIdBySlug,
} from "@utils/get-products-by-region";
import { productTransformer } from "../transformers/getProduct";
import { Metadata } from "next";
import { generateProductMetadata } from "@utils/generate-metadata";

export async function getTransformedProductBySlug(
  slug: string,
): Promise<Product | null> {
  const product = await getProductBySlug(slug);
  return product ? productTransformer(product) : null;
}

export async function generateMetadataBySlug(slug: string): Promise<Metadata> {
  const productId = await getProductIdBySlug(slug);
  return productId
    ? await generateProductMetadata(productId)
    : { title: "Not Found" };
}
