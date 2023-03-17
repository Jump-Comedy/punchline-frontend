
import {productTransformer} from "./getProduct";
import {Product} from "../models/models";

export function productsTransformer(response: { products: Product[] }) {
    if (!response.products || response.products.length === 0) return []
    return response.products.map(p => productTransformer(p))
}