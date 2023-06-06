import {Order} from "@medusajs/medusa";

export function replaceAnalyticsCode(code: string, order: Order | undefined) {
    let fbqReplacementValue = ''
    if (order) {
        const template = `fbq('track', 'Purchase', {value: AMOUNT, currency: 'CURRENCY'});`
        fbqReplacementValue = template.replace('AMOUNT', `${order.subtotal/100}`)
            .replace('CURRENCY', order.currency_code.toUpperCase())
    }
    return code.replaceAll("FBQ_REPLACEMENT_TOKEN", fbqReplacementValue)
}

