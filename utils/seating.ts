import {Cart} from "@medusajs/medusa";

export type Seating = {
    variantSeating: VariantSeating[]
}

type VariantSeating = {
    variantId: string
    seatSelectionsRequired: number
    seatSelections: {
        seatNumber: string
    }[]
}

export function cartNeedsSeatsSelected(cart: Cart): boolean {
    if (!cart || !cart.context || !cart.context.seating) {
        return false
    }
    const seating = cart.context.seating as Seating
    return seating.variantSeating.some(vs => vs.seatSelectionsRequired !== vs.seatSelections.length)
}
