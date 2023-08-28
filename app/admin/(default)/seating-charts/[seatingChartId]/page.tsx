"use client"
import SeatingChartForm from "../../../../../components/seating-chart-form";
import {PageName} from "../../../../../components/page-name";
import Link from "next/link";
import * as React from "react";
import {useEffect, useState} from "react";
import {Form, Formik} from "formik";
import {CreateSeatingBlockFromDimensionsInput} from "../../../../seating-map/seating-block";
import {TextInput} from "../../../../../components/forms/text-input";
import {toast} from "react-toastify";
import {toastOptions} from "../../../../../utils/toast-options";
import {useGetSeatingChartMutation, useUpdateSeatingChartMutation} from "../../../../../store/apiSlice";
import {SeatingChartContainer} from "../../../../seating-map/seating-chart-container";
import {SeatingChart} from "../../../../../models/models";

export default function Page({params}: any) {

    const [open, setOpen] = useState(false)
    const [updateSeatingChart] = useUpdateSeatingChartMutation()
    const [seatingChartContainer, setSeatingChartContainer] = useState<SeatingChartContainer>()
    const [seatingChart, setSeatingChart] = useState<SeatingChart>()
    const [getSeatingChart] = useGetSeatingChartMutation()

    useEffect(() => {
        const load = async () => {
            try {
                const sc = await getSeatingChart(params.seatingChartId).unwrap()
                setSeatingChartContainer(new SeatingChartContainer({
                    savedState: sc.content
                }))
                setSeatingChart(sc)
            } catch (e: any) {
                toast.warning(e.data.error[0], toastOptions)
            }
        }
        load()
    }, [])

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

    if (!seatingChartContainer) return <div>Loading...</div>
    return <>

        <PageName title={"Edit Seating Chart"}/>
        <div className="text-sm breadcrumbs mb-2">
            <ul>
                <li><Link href={"/admin/seating-charts"}>Manage Seating Charts</Link></li>
                <li>Edit Seating Chart</li>
            </ul>
        </div>
        <button className={"btn btn-primary"} onClick={() => setOpen(true)}>Add</button>
        <SeatingChartForm seatingChartContainer={seatingChartContainer}/>
        <div className={"flex flex-col gap-y-4"}>
            <button className={"btn btn-secondary"} onClick={() => save()}>Save</button>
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
                                <TextInput name={"columns"} label={"Columns"}/>
                            </div>

                            <button type={"button"} onClick={() => setOpen(false)} className="btn btn-ghost">Close</button>
                            <button className="btn btn-primary">Add</button>
                        </Form>}
                    </Formik>
                </div>
            </div>
        </dialog>
    </>
}
