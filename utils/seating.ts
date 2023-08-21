import {Cart} from "@medusajs/medusa";
import Medusa from "@medusajs/medusa-js";

type Seating = {
    variantSeating: VariantSeating[]
}

type VariantSeating = {
    variantId: string
    seatSelectionsRequired: number
    seatSelections: {
        seatNumber: string
    }[]
}
const emptySeating: Seating = {
    variantSeating: []
}

function getSeatingFromCart(cart: Cart): Seating {
    return cartHasSeatingInfo(cart) ? cart.context.seating as Seating : emptySeating
}
function cartHasSeatingInfo(cart: Cart): boolean {
    return cart.context && cart.context.seating ? true : false
}
function isVariantInSeating(variantId: string, seating: Seating): boolean {
    return seating.variantSeating.some(v => v.variantId === variantId)
}
export function cartNeedsSeatsSelected(cart: Cart): boolean {
    if (!cartHasSeatingInfo(cart)) {
        return false
    }
    const seating = getSeatingFromCart(cart)
    return seating.variantSeating.some(vs => vs.seatSelectionsRequired !== vs.seatSelections.length)

}
export async function addVariantToSeating(medusa: Medusa, cart: Cart, variantId: string, quantity: number) {
    const seating = getSeatingFromCart(cart)
    if (isVariantInSeating(variantId, seating)) {
        const variantSeating = seating.variantSeating.find(s => s.variantId === variantId) as VariantSeating
        variantSeating.seatSelectionsRequired = quantity
    } else {
        seating.variantSeating.push({seatSelections: [], seatSelectionsRequired: quantity, variantId})
    }
    await medusa.carts.update(cart.id, {context: {seating}})
}