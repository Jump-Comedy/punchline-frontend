
import {productTransformer} from "./getProduct";
import {Product} from "../models/models";

export function productsTransformer(response: { products: Product[] }) {
    return response.products.map(p => productTransformer(p))
}