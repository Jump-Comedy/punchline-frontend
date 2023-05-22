import {Product, ProductVariant} from "../models/models";
import {toShowtime} from "./date";

export const consolidatedShowtimes = (product: Product, showPast: boolean = false) => {
    const showtimes = (showPast ? product.inactiveVariants : product.activeVariants).map(v => (
        v.options.map(o => toShowtime(o.value))
    )).flat()
    return [...new Set(showtimes)];
}
export const firstVariant = (variants: ProductVariant[]): ProductVariant | undefined => {
    return variants && variants.length !== 0 ? variants[0] : undefined
}

export function firstVariantCanBeAddedToCart(variants: ProductVariant[]) {
    if (variants.length === 0) {
        return false
    } else {
        const first = variants[0];
        return first.manage_inventory && first.inventory_quantity !== 0
    }
}