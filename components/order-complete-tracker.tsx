import {Order} from "@medusajs/medusa";
import {useEffect, useState} from "react";
import {Product} from "../models/models";
import {createPurchasePayload, sendGaEvent} from "../utils/google-analytics";

type OrderCompleteTrackerProps = {
    order: Order
}
function onlyUnique(value: string, index: number, array: string[]): boolean {
    return array.indexOf(value) === index;
}

export function OrderCompleteTracker({order}: OrderCompleteTrackerProps) {
    const [trackedEnabled, setTrackerEnabled] = useState(false)
    const [title, setTitle] = useState("")
    useEffect(() => {
       setTrackerEnabled(order.items.some(i => {
            const account  = (i.variant.product as Product).account
            return !!account.cmsApiKey
        }))
        setTitle(order.items.map(i => i.variant.product.title).filter(onlyUnique).join(","))

    }, [trackedEnabled])

    useEffect(() => {
        sendGaEvent('purchase', createPurchasePayload(order))
    }, [])
    return trackedEnabled ? <img src={`https://tradablebits.com/pixels/7177683/event?event_name=${encodeURIComponent(title)}&event_amount=${order.subtotal/100}&order_key=${order.id}`}
                style={{width: 0, height: 0, display: 'none'}}/> : <></>
}