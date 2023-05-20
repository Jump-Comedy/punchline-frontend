import {Product} from "../models/models";
import {toShowtime} from "./date";
import {ProductVariant} from "@medusajs/medusa";

export const conslidatedShowtimes = (product: Product, showPast: boolean) => {
    const showtimes = (showPast ? product.inactiveVariants : product.activeVariants).map(v => (
        v.options.map(o => toShowtime(o.value))
    )).flat()
    return [...new Set(showtimes)];
}
export const firstVariant = (variants: ProductVariant[]): ProductVariant | undefined => {
    return variants && variants.length !== 0 ? variants[0] : undefined
}