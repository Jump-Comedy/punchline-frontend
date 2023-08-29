import {
    useGetSeatAllocationsMutation,
    useGetSeatingChartMutation,
    useLazyGetProductVariantQuery
} from "../store/apiSlice";
import {useEffect, useState} from "react";
import {SeatingChartContainer} from "../app/seating-map/seating-chart-container";
import SeatingChartForm from "./seating-chart-form";
import {getVariantDisplayTitle} from "./variant-info";
import {ProductVariant} from "../models/models";

export default function VariantSeatingManager({variantId}: {variantId: string}) {
    const [seatingChartContainer, setSeatingChartContainer] = useState<SeatingChartContainer | null>()
    const [getVariant] = useLazyGetProductVariantQuery()
    const [getSeatAllocations] = useGetSeatAllocationsMutation()
    const [getSeatingChart] = useGetSeatingChartMutation()
    const [variant, setVariant] = useState<ProductVariant>()

    useEffect(() => {
        const load = async () => {
            const variant = await getVariant(variantId).unwrap();
            setVariant(variant)
            const seatAllocations = await getSeatAllocations({variantId}).unwrap()
            const seatingChart = await getSeatingChart(variant.seatingChart.id).unwrap()
            const seatingChartContainer1 = new SeatingChartContainer({
                seatAllocations,
                savedState: seatingChart.content,
                selectable: true
            });
            setSeatingChartContainer(seatingChartContainer1)
        }
        load()
    }, [getVariant, getSeatAllocations, getSeatingChart])

    if (!seatingChartContainer || !variant) return <></>
    return <div>
        <dialog id="my_modal_1" className="modal modal-open">
            <div className="modal-box w-3/4 max-w-5xl">
                <h3 className="font-bold text-lg">Hello!</h3>
                <p className="py-4">{getVariantDisplayTitle(variant)}</p>
                <SeatingChartForm seatingChartContainer={seatingChartContainer}/>
            </div>
        </dialog>


    </div>
}