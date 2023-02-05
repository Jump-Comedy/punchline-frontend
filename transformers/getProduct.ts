import {Product, ProductVariant} from "@medusajs/medusa";
import dayjs from "dayjs";
import {SHOWTIME_FORMAT} from "../utils/date";
dayjs.extend(require('dayjs/plugin/customParseFormat'))
dayjs.extend(require('dayjs/plugin/isSameOrAfter'))

export function productTransformer(product: Product): ProductWrapper {
    const variants = product.variants.filter((v) => {
        const eventDate = dayjs(v.title, SHOWTIME_FORMAT)
        const today = dayjs()
        // @ts-ignore
        return eventDate.isSameOrAfter(today, 'date')
    });
    return {original: product, variants}
}


export interface ProductWrapper {
    original: Product
    variants: ProductVariant[]
}