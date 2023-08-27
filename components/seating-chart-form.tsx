"use client"
import {Stage} from '@pixi/react';
import {Application} from '@pixi/app';
import {useEffect, useState} from "react";

import {Form, Formik} from "formik";
import {CreateSeatingBlockFromDimensionsInput} from "../app/seating-map/seating-block";
import {TextInput} from "./forms/text-input";
import {useGetSeatingChartMutation, useUpdateSeatingChartMutation} from "../store/apiSlice";
import {SeatAllocation, SeatingChart} from "../models/models";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../utils/toast-options";
import {SeatingChartContainer} from "../app/seating-map/seating-chart-container";

export default function SeatingChartForm({seatSelectionsRequired = 0, seatingChartId, seatAllocations, onSeatingChartUpdate}:
{numSeatsToSelect?: number,
    seatAllocations?: SeatAllocation[],
    seatingChartId: string,
    seatSelectionsRequired?: number
    onSeatingChartUpdate?: (seatsSelected: string[]) => undefined}) {
    const [open, setOpen] = useState(false)
    const [app, setApp] = useState<Application>()
    const [seatingChartContainer, setSeatingChartContainer] = useState<SeatingChartContainer>()
    const [getSeatingChart] = useGetSeatingChartMutation()
    const [updateSeatingChart] = useUpdateSeatingChartMutation()
    const [seatingChart, setSeatingChart] = useState<SeatingChart>()

    useEffect(() => {
        const load = async () => {
            try {
                setSeatingChart(await getSeatingChart(seatingChartId).unwrap())
            } catch (e: any) {
                toast.warning(e.data.error[0], toastOptions)
            }
        }
        load()
    }, [])

    useEffect(() => {
        if (!seatingChart || !app) return;
        app?.stage.removeChildren()
        const seatingChartContainer = new SeatingChartContainer({
            onSeatingChartUpdate,
            seatSelectionsRequired,
            savedState: seatingChart.content,
            seatAllocations
        })
        seatingChartContainer.load()
        app.stage.addChild(seatingChartContainer)
        setSeatingChartContainer(seatingChartContainer)

    }, [seatingChart, app])

    async function save() {
        const result = seatingChartContainer?.toJson()
        try {
            await updateSeatingChart({
                id: seatingChart?.id,
                name: seatingChart?.name,
                content: result
            }).unwrap()
        } catch (e: any) {
            toast.warning(e.data.error[0], toastOptions)
        }
    }

    if (!seatingChart) return <div>Loading...</div>

    return <>
        <ToastContainer/>
        <div className={"flex"}>
        <div className={"flex flex-col"}>
            <Stage options={ {backgroundColor: '#eee'} }  onMount={setApp}></Stage>
        </div>
        <div className={"flex flex-col gap-y-4"}>
            <button className={"btn btn-primary"} onClick={() => setOpen(true)}>Add</button>
            <button className={"btn btn-secondary"} onClick={() => save()}>Save</button>
            <button className={"btn btn-secondary"} onClick={() => app?.stage.removeChildren()}>Destroy</button>
        </div>
    </div>
        <dialog className={`modal ${open ? 'modal-open' : ''}`}>
            <div className={`modal-box`}>
                <h3 className="font-bold text-lg">Hello!</h3>
                <div className="modal-action">
                    <Formik onSubmit={(values: CreateSeatingBlockFromDimensionsInput) => {
                        seatingChartContainer?.addSeatingBlock(values)
                        setOpen(false)
                    } } initialValues={ {rows: 3, columns: 2} } >{props =>
                        <Form>
                            <div className={"w-40"}>
                                <TextInput name={"rows"} label={"Rows"}/>
                                <TextInput name={"columns"} label={"Rows"}/>
                            </div>

                            <button type={"button"} onClick={() => setOpen(false)} className="btn btn-ghost">Close</button>
                            <button className="btn btn-primary">Add</button>

                        </Form>}

                    </Formik>
                </div>
            </div>
        </dialog>
    </>
};
