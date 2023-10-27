import {Order} from "@medusajs/medusa";

export function replaceAnalyticsCode(code: string, order: Order | undefined) {
    let fbqReplacementValue = ''
    if (order) {
        const fbqTemplate = `fbq('track', 'Purchase', {value: AMOUNT, currency: 'CURRENCY'});`
        fbqReplacementValue = fbqTemplate.replace('AMOUNT', `${order.subtotal/100}`)
            .replace('CURRENCY', order.currency_code.toUpperCase())
        code = code.replaceAll("ORDER_ID", order.id)
        code = code.replaceAll("AMOUNT", `${order.subtotal/100}`)
        code = code.replaceAll("CURRENCY", order.currency_code.toUpperCase())
        code = code.replaceAll("EMAIL", order.email)
    } else {
        code = code.replaceAll("ORDER_ID", 'ignore')
        code = code.replaceAll("AMOUNT", '0')
        code = code.replaceAll("CURRENCY", 'NOTACURRENCY')
        code = code.replaceAll("EMAIL", 'noemail@example.com')
    }
    return code.replaceAll("FBQ_REPLACEMENT_TOKEN", fbqReplacementValue)
}

