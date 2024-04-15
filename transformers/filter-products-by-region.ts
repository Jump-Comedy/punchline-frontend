import { Product } from "../models/models";
import { Region } from "@medusajs/medusa";

export default function filterProductsByRegion(
  products: Product[],
  region: Region,
): Product[] {
  return products.filter((p) => {
    return p.variants.some(
      (v) => v.prices[0].currency_code === region.currency_code,
    );
  });
}
