import {ProductVariant} from "@medusajs/medusa";
import {toShowtime} from "../utils/date";

type VariantInfoProps = {
    variant: ProductVariant
}
export function VariantInfo({variant}: VariantInfoProps) {
    const showtime = variant.options[0].value
    const title = variant.title
    if (showtime === title) {
        return <div className={"text-lg text-accent"}>{showtime}</div>
    } else if (!title || title.trim() === '') {
        return <div className={"text-lg text-accent"}>{showtime}</div>
    } else if (showtime && title) {
        return <><div className={"text-lg text-accent"}>{toShowtime(showtime)}</div>
        <div className={"text-sm"}>{title}</div></>
    } else {
        return <>No info found</>
    }
}
