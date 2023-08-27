"use client"
import {useSelector} from "react-redux";
import {replaceCart, selectCartState} from "../store/cart-slice";
import {useEffect, useState} from "react";
import {cartNeedsSeatsSelected, getNumSeatsNeedingToBeSelected, Seating} from "../utils/seating";
import {Cart} from "@medusajs/medusa";
import {ProductVariant, SeatAllocation} from "../models/models";
import {useGetSeatAllocationsMutation, useLazyGetProductVariantQuery, useReserveSeatsMutation} from "../store/apiSlice";
import SeatingChartForm from "./seating-chart-form";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../utils/toast-options";
import {useAppDispatch} from "../store/store";

export type ReserveSeatValues = {
    cartId: string,
    variantId: string
    seatNumbers: string[]
}

export default function SeatSelector() {
    const [showSeatSelector, setShowSeatSelector] = useState(false)
    const [variant, setVariant] = useState<ProductVariant>()
    const [seatAllocations, setSeatAllocations] = useState<SeatAllocation[]>()
    const [numSeatsToSelect, setNumSeatsToSelect] = useState<number>(0)
    const [seatsSelected, setSeatsSelected] = useState<string[]>([])
    const [getVariant] = useLazyGetProductVariantQuery()
    const [getSeatAllocations] = useGetSeatAllocationsMutation()
    const [reserveSeats] = useReserveSeatsMutation()
    const cart = useSelector(selectCartState) as Cart
    const dispatch = useAppDispatch()
    useEffect(() => {
        if (!cart || !cart.context) {
            return
        }
        setShowSeatSelector(cartNeedsSeatsSelected(cart))
    }, [cart?.context])

    useEffect(() => {
        if (!showSeatSelector || !cart || !cart.context || !cart.context.seating) return
        const seating = cart.context.seating as Seating
        const variantSeating = seating.variantSeating.find(vs => vs.seatSelections.length < vs.seatSelectionsRequired)
        if (variantSeating) {
            getVariant(variantSeating.variantId).then((result) => {
                setVariant(result.data)
                setNumSeatsToSelect(getNumSeatsNeedingToBeSelected(cart, variantSeating.variantId))
            })
            getSeatAllocations({cartId: cart.id, variantId: variantSeating.variantId}).then((result) => {
                // @ts-ignore
                setSeatAllocations(result.data)
            })
        }
    }, [showSeatSelector, cart])

    async function saveSeatSelection() {
        const params = {
            cartId: cart.id,
            variantId: variant?.id as string,
            seatNumbers: seatsSelected
        }
        try {
            const c = await reserveSeats(params).unwrap()
            await dispatch(replaceCart(c))
        } catch (e: any) {
            toast.warning(e.data.error[0], toastOptions)
        }

    }

    function onSeatingChartUpdate (seatsSelected: string[]): undefined {
        setSeatsSelected(s => {
            return structuredClone(seatsSelected)
        })
        return undefined
    }

    return <div>
        <ToastContainer/>
        <dialog className={`modal ${showSeatSelector ? 'modal-open' : ''}`}>
            <div className="modal-box w-full max-w-5xl">
                <h3 className="font-bold text-lg">Seat Selector</h3>

                {
                    variant && seatAllocations && <div>
                        {numSeatsToSelect && <div className={"flex"}>
                            <p className="py-4">Please select {numSeatsToSelect} seats.</p> {seatsSelected.length}
                            <button className={"btn btn-primary"} onClick={saveSeatSelection} disabled={numSeatsToSelect !== seatsSelected.length}>Save Seat Selection</button>
                        </div>}
                    <SeatingChartForm
                        seatSelectionsRequired={numSeatsToSelect}
                        seatingChartId={variant.seatingChart.id}
                        onSeatingChartUpdate={onSeatingChartUpdate}
                        seatAllocations={seatAllocations}/>
                    </div>
                }
            </div>
        </dialog>
    </div>
}