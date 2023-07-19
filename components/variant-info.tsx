import {ProductVariant} from "@medusajs/medusa";
import {toShowtime} from "../utils/date";
import {Product} from "../models/models";

type VariantInfoProps = {
    variant: ProductVariant
}

export function VariantInfo({variant}: VariantInfoProps) {
    return getVariantDisplayTitle(variant)
}

export const getVariantShowtimeOnly = (variant: ProductVariant) => {
    return toShowtime(variant.options[0].value)
}

export const getVariantsShowtimeOnly = (product: Product) => {
    return product.variants.map(v => getVariantShowtimeOnly(v)).join(", ")
}

export const getCondensedShowtimes = (product: Product) => {
    let result = ""
    product.variants.forEach( (value, index) => {
        result += toShowtime(value.options[0].value, 'ddd MMM D, h:mm A')
        if (index !== product.variants.length-1) {
            result += ", "
        }
    })
    return result
}

export const getVariantDisplayTitle = (variant: ProductVariant, withFormatting: boolean = true) => {
    if (!variant.options || variant.options.length === 0) {
        if (variant.title) {
            return withFormatting === true ? <div className={"text-lg text-accent"}>{variant.title}</div> : <>{variant.title}</>
        } else {
            return <>no description found</>
        }
    }
    const showtime = toShowtime(variant.options[0].value)
    const title = variant.title
    if (showtime === title) {
        return withFormatting === true ? <div className={"text-lg text-accent"}>{variant.title}</div> : <>{variant.title}</>
    } else if (!title || title.trim() === '') {
        return withFormatting === true ? <div className={"text-lg text-accent"}>{showtime}</div> : <>{showtime}</>
    } else if (showtime && title) {
        return withFormatting === true ? <><div className={"text-lg text-accent"}>{toShowtime(showtime)}</div>
            <div className={"text-sm"}>{title}</div></> : <>{toShowtime(showtime)} / {title}</>
    } else {
        return <div/>
    }
}
