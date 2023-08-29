import {
    useBlockSeatsMutation,
    useGetSeatAllocationsMutation,
    useGetSeatingChartMutation,
    useLazyGetProductVariantQuery
} from "../store/apiSlice";
import {useEffect, useState} from "react";
import {SeatingChartContainer} from "../app/seating-map/seating-chart-container";
import SeatingChartForm from "./seating-chart-form";
import {getVariantDisplayTitle} from "./variant-info";
import {ProductVariant} from "../models/models";
import {Seat} from "../app/seating-map/seat";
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
    const [variant, setVariant] = useState<ProductVariant>()
    const [selectedSeats, setSelectedSeats] = useState<Seat[]>([])
    const [render, setRender] = useState(0)

    const onAdminSeatSelect = async (seats: Seat[]) => {
        setSelectedSeats(seats)
    }

    const blockSeatsHandler = async () => {
        try {
            await blockSeats({
                seatNumbers: selectedSeats.map(s => s.id),
                variantId: variant?.id as string
            }).unwrap()
            toast.success("Seats blocked", toastOptions)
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
                    <button onClick={blockSeatsHandler} disabled={!selectedSeats.length} className={"btn btn-primary"}>Block</button>
                    <button disabled={!selectedSeats.length} className={"btn btn-primary"}>Set Price</button>
                </div>
                <SeatingChartForm seatingChartContainer={seatingChartContainer}/>
            </div>
        </dialog>


    </div>
}