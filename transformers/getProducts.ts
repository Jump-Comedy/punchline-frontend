import {Product} from "@medusajs/medusa";
import {productTransformer} from "./getProduct";

export function productsTransformer(response: { products: Product[] }) {
    return response.products.map(p => productTransformer(p))
}