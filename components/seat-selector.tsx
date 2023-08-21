"use client"
import {useSelector} from "react-redux";
import {selectCartState} from "../store/cart-slice";
import {useEffect, useState} from "react";
import {cartNeedsSeatsSelected} from "../utils/seating";
import {Cart} from "@medusajs/medusa";

function onSeatSelect() {
    // cut record in seat table
    // get latest seat allocations back
    // update cart
}
export default function SeatSelector() {
    const [showSeatSelector, setShowSeatSelector] = useState(false)

    const cart = useSelector(selectCartState) as Cart

    useEffect(() => {
        if (!cart || !cart.context) {
            return
        }
        setShowSeatSelector(cartNeedsSeatsSelected(cart))

    }, [cart?.context])
    return <div>
        <dialog className={`modal ${showSeatSelector ? 'modal-open' : ''}`}>
            <div className="modal-box">
                <h3 className="font-bold text-lg">Seat Selector</h3>
                <p className="py-4">This is the seat selctor.</p>
            </div>
            <form method="dialog" className="modal-backdrop">
                <button>close</button>
            </form>
        </dialog>
    </div>
}