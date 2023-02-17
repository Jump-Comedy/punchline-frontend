import {ProductVariant} from "@medusajs/medusa";
import dayjs from "dayjs";
import {SHOWTIME_FORMAT} from "../utils/date";
import {Product} from "../models/models";
dayjs.extend(require('dayjs/plugin/customParseFormat'))
dayjs.extend(require('dayjs/plugin/isSameOrAfter'))

export function productTransformer(product: Product): ProductWrapper {
    const today = dayjs()
    const variants = product.variants.filter((v) => {
        const showtime = getShowtime(product, v)
        const eventDate = dayjs(showtime, SHOWTIME_FORMAT)
        // @ts-ignore
        return eventDate.isSameOrAfter(today, 'date')

    });
    return {original: product, variants}
}

export function getShowtime(product: Product, variant: ProductVariant): string {
    const showtimeOption = product.options.find(o => o.title === 'Showtime')
    let showtimeOptionId: string | undefined
    if (showtimeOption) {
        showtimeOptionId = showtimeOption.id
    }
    if (showtimeOptionId) {
        const showtimeVariantOption = variant.options.find(o => o.option_id === showtimeOptionId)
        if (showtimeVariantOption) {
            return showtimeVariantOption.value
        }
    }
    return variant.title
}


export interface ProductWrapper {
    original: Product
    variants: ProductVariant[]
}