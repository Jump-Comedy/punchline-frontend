"use client"
import {useSelector} from "react-redux";
import {selectCartState} from "../store/cart-slice";
import {useEffect, useState} from "react";
import {cartNeedsSeatsSelected, Seating} from "../utils/seating";
import {Cart} from "@medusajs/medusa";
import {ProductVariant} from "../models/models";
import {useMedusa} from "../hooks/medusa";
import {useLazyGetProductVariantQuery} from "../store/apiSlice";

function onSeatSelect() {
    // cut record in seat table
    // get latest seat allocations back
    // update cart
}
export default function SeatSelector() {
    const [showSeatSelector, setShowSeatSelector] = useState(false)
    const [variant, setVariant] = useState<ProductVariant>()
    const [getVariant] = useLazyGetProductVariantQuery()
    const cart = useSelector(selectCartState) as Cart
    useEffect(() => {
        if (!cart || !cart.context) {
            return
        }
        setShowSeatSelector(cartNeedsSeatsSelected(cart))
    }, [cart?.context])

    useEffect(() => {
        if (!showSeatSelector || !cart || !cart.context || !cart.context.seating) return
        const seating = cart.context.seating as Seating
        const needs = seating.variantSeating.find(vs => vs.seatSelections.length < vs.seatSelectionsRequired)
        if (needs) {
            getVariant(needs.variantId).then((result) => {
                setVariant(result.data)
            })
        }
    }, [showSeatSelector, cart])

    return <div>
        <dialog className={`modal ${showSeatSelector ? 'modal-open' : ''}`}>
            <div className="modal-box">
                <h3 className="font-bold text-lg">Seat Selector</h3>
                <p className="py-4">This is the seat selctor.</p>
                <pre>{variant ? JSON.stringify(variant, null, 2) : <div>Loading...</div>}</pre>
            </div>
            <form method="dialog" className="modal-backdrop">
                <button>close</button>
            </form>
        </dialog>
    </div>
}