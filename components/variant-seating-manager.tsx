import {
    useBlockSeatsMutation,
    useGetSeatAllocationsMutation,
    useGetSeatingChartMutation,
    useLazyGetProductVariantQuery, useUnblockSeatsMutation
} from "../store/apiSlice";
import {useEffect, useState} from "react";
import {OnAdminSeatSelectProps, SeatingChartContainer} from "../app/seating-map/seating-chart-container";
import SeatingChartForm from "./seating-chart-form";
import {getVariantDisplayTitle} from "./variant-info";
import {ProductVariant} from "../models/models";
import {toast} from "react-toastify";
import {toastOptions} from "../utils/toast-options";
export type BlockSeatsValues = {
    seatNumbers: string[]
    variantId: string
}
export default function VariantSeatingManager({variantId}: {variantId: string}) {
    const [seatingChartContainer, setSeatingChartContainer] = useState<SeatingChartContainer | null>()
    const [getVariant] = useLazyGetProductVariantQuery()
    const [getSeatAllocations] = useGetSeatAllocationsMutation()
    const [getSeatingChart] = useGetSeatingChartMutation()
    const [blockSeats] = useBlockSeatsMutation()
    const [unblockSeats] = useUnblockSeatsMutation()
    const [variant, setVariant] = useState<ProductVariant>()
    const [selectedSeats, setSelectedSeats] = useState<OnAdminSeatSelectProps>({
        openSeats: [],
        blockedSeats: []
    })
    const [render, setRender] = useState(0)

    const onAdminSeatSelect = async (selectedSeats: OnAdminSeatSelectProps) => {
        setSelectedSeats(selectedSeats)
    }

    const blockSeatsHandler = async () => {
        try {
            await blockSeats({
                seatNumbers: selectedSeats.openSeats.map(s => s.id),
                variantId: variant?.id as string
            }).unwrap()
            setSelectedSeats(s => ({blockedSeats: [], openSeats: []}))
            toast.success("Seats blocked", toastOptions)
            setRender(r => r + 1 )
        } catch (e: any) {
            toast.warning(e.data.error[0], toastOptions)
        }
    }

    const unblockSeatsHandler = async () => {
        try {
            await unblockSeats({
                seatNumbers: selectedSeats.blockedSeats.map(s => s.id),
                variantId: variant?.id as string
            }).unwrap()
            setSelectedSeats(s => ({blockedSeats: [], openSeats: []}))
            toast.success("Seats unblocked", toastOptions)
            setRender(r => r + 1 )
        } catch (e: any) {
            toast.warning(e.data.error[0], toastOptions)
        }
    }

    useEffect(() => {
        const load = async () => {
            const variant = await getVariant(variantId).unwrap();
            setVariant(variant)
            const seatAllocations = await getSeatAllocations({variantId}).unwrap()
            const seatingChart = await getSeatingChart(variant.seatingChart.id).unwrap()
            const seatingChartContainer1 = new SeatingChartContainer({
                seatAllocations,
                savedState: seatingChart.content,
                selectable: true,
                onAdminSeatSelect
            });
            setSeatingChartContainer(seatingChartContainer1)
        }
        load()
    }, [getVariant, getSeatAllocations, getSeatingChart, render])

    if (!seatingChartContainer || !variant) return <></>
    return <div>
        <dialog id="my_modal_1" className="modal modal-open">
            <div className="modal-box w-3/4 max-w-5xl">
                <h3 className="font-bold text-lg">Hello!</h3>
                <p className="py-4">{getVariantDisplayTitle(variant)}</p>
                <div className={"flex gap-x-2"}>
                    <button onClick={blockSeatsHandler} disabled={!selectedSeats.openSeats.length} className={"btn btn-primary"}>Block</button>
                    <button onClick={unblockSeatsHandler} disabled={!selectedSeats.blockedSeats.length} className={"btn btn-primary"}>Unblock</button>
                    <button disabled={!selectedSeats.openSeats.length} className={"btn btn-primary"}>Set Price</button>
                </div>
                <SeatingChartForm seatingChartContainer={seatingChartContainer}/>
            </div>
        </dialog>


    </div>
}