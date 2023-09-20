"use client"
import SeatingChartForm from "../../../../../components/seating-chart-form";
import {PageName} from "../../../../../components/page-name";
import Link from "next/link";
import * as React from "react";
import {useEffect, useState} from "react";
import {Form, Formik} from "formik";
import {ColumnPattern, CreateSeatingBlockFromDimensionsInput, RowPattern} from "../../../../seating-map/seating-block";
import {TextInput} from "../../../../../components/forms/text-input";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../../../../utils/toast-options";
import {useGetSeatingChartMutation, useUpdateSeatingChartMutation} from "../../../../../store/apiSlice";
import {SeatingChartContainer} from "../../../../seating-map/seating-chart-container";
import {SeatingChart} from "../../../../../models/models";
import {SelectInput} from "../../../../../components/forms/select-input";
import Image from "next/image";
import {SeatNumberGenerator} from "../../../../seating-map/seat-number-generator";
export default function Page({params}: any) {

    const [openAddSection, setOpenAddSection] = useState(false)
    const [openAddGenericObject, setOpenAddGenericObject] = useState(false)
    const [updateSeatingChart] = useUpdateSeatingChartMutation()
    const [seatingChartContainer, setSeatingChartContainer] = useState<SeatingChartContainer>()
    const [seatingChart, setSeatingChart] = useState<SeatingChart>()
    const [getSeatingChart] = useGetSeatingChartMutation()

    useEffect(() => {
        const load = async () => {
            try {
                const sc = await getSeatingChart(params.seatingChartId).unwrap()
                setSeatingChartContainer(new SeatingChartContainer({
                    savedState: sc.content,
                    showDeleteOptionOnObjects: true,
                    draggable: true,
                    selectable: false,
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
            toast.success("Seating chart updated", toastOptions)
        } catch (e: any) {
            toast.warning(e.data.error[0], toastOptions)
        }
    }

    if (!seatingChartContainer || !seatingChart) return <div>Loading...</div>
    return <>
        <ToastContainer/>
        <div className="text-sm breadcrumbs mb-2">
            <ul>
                <li><Link href={"/admin/seating-charts"}>Manage Seating Charts</Link></li>
                <li>Edit {seatingChart.name}</li>
            </ul>
        </div>
        <PageName title={`Edit ${seatingChart.name}`}/>
        <div className={"flex flex-col gap-2 w-fit"}>
            <div className={"flex justify-between"}>
                <div className={"flex gap-x-2"}>
                    <button className={"btn btn-accent"} onClick={() => setOpenAddSection(true)}>Add a Seating Section</button>
                    <button className={"btn btn-accent"} onClick={() => setOpenAddGenericObject(true)}>Add an Object</button>
                </div>
                <button className={"btn btn-primary"} onClick={() => save()}>Save Changes</button>
            </div>
            <div>
                <p className={"mb-2"}>
                    The customer will see a zoomed in view of the seating chart and will not see any seating labels.
                </p>
                <SeatingChartForm seatingChartContainer={seatingChartContainer}/>
            </div>
        </div>
        <dialog className={`modal ${openAddSection ? 'modal-open' : ''}`}>
            <div className={`modal-box`}>
                <h3 className="font-bold text-lg">Add a Section</h3>
                    <Formik onSubmit={(values: CreateSeatingBlockFromDimensionsInput) => {
                        try {
                            new SeatNumberGenerator(
                                values.rowPattern, values.columnPattern, values.rows, values.columns, values.manualRowPattern, values.manualColumnPattern
                            )
                            seatingChartContainer?.addSeatingBlock(values)
                            setOpenAddSection(false)
                        } catch (e: any) {
                            toast.warning(e.message, toastOptions)
                        }
                    } } initialValues={ { manualRowPattern: "", manualColumnPattern: "", rows: 3, columns: 2, columnPattern: ColumnPattern.A_Z, rowPattern: RowPattern.NUMERIC, label: 'GA' } } >{props =>
                        <Form>
                            <div className={"w-96 mt-4"}>
                                <div className={"grid grid-cols-2 gap-4"}>
                                    <div className={"col-span-2"}><TextInput name={"label"} label={"Section Name"} placeholder={"GA"}/></div>
                                    <div><TextInput name={"rows"} label={"Number of Rows"}/></div>
                                    <div><TextInput name={"columns"} label={"Number of Seats per Row"}/></div>
                                </div>
                                <div className={"flex flex-col"}>
                                        <SelectInput name={"rowPattern"} label={"Row Naming Pattern"} options={Object.values(RowPattern)}/>
                                        {props.values.rowPattern === RowPattern.MANUAL && <TextInput name={"manualRowPattern"} label={`Row Labels: Enter ${props.values.rows} values separated by commas`} />}
                                        <SelectInput name={"columnPattern"} label={"Seat Naming Pattern"} options={Object.values(ColumnPattern)}/>
                                        {props.values.columnPattern === ColumnPattern.MANUAL && <TextInput name={"manualColumnPattern"} label={`Seat Labels: Enter ${props.values.columns} values separated by commas`} />}
                                </div>

                            </div>
                            <div className={"modal-action"}>
                                <button type={"button"} onClick={() => setOpenAddSection(false)} className="btn btn-ghost">Close</button>
                                <button type={"submit"} className="btn btn-primary">Add Section</button>
                            </div>
                        </Form>}
                    </Formik>
            </div>
        </dialog>

        <dialog className={`modal ${openAddGenericObject ? 'modal-open' : ''}`}>
            <div className={`modal-box`}>
                <h3 className="font-bold text-lg">Add Object</h3>
                <p>
                    Click on an item to add it to the seating chart.
                </p>
                <Formik onSubmit={(values: {type: string}) => {
                    seatingChartContainer?.addObject({type: values.type})
                    setOpenAddGenericObject(false)
                } } initialValues={ { type: "" } } >{props =>
                    <Form>
                        <div className={"w-64 mt-4"}>
                            <div className={"grid grid-cols-2 gap-4 items-center"}>
                                <Image onClick={() => {
                                    props.values.type = 'washroom'
                                    props.submitForm()
                                }} src={'https://i.imgur.com/AcOdn9U.png'} height={100} width={100} alt={"Washroom"}/>

                                <Image onClick={() => {
                                    props.values.type = 'stage'
                                    props.submitForm()
                                }} src={'https://i.imgur.com/lNrGnmt.png'} height={100} width={100} alt={"Stage"}/>

                                <Image onClick={() => {
                                    props.values.type = 'big-stage'
                                    props.submitForm()
                                }} src={'https://i.imgur.com/YtM8Wkr.png'} height={57} width={200} alt={"Stage"}/>

                                <Image onClick={() => {
                                    props.values.type = 'bar'
                                    props.submitForm()
                                }} src={'https://i.imgur.com/nE9vUBM.png'} height={100} width={100} alt={"Bar"}/>

                                <Image onClick={() => {
                                    props.values.type = 'entrance'
                                    props.submitForm()
                                }} src={'https://i.imgur.com/dmUOZx3.png'} height={100} width={100} alt={"Bar"}/>

                            </div>

                        </div>
                        <div className={"modal-action"}>
                            <button type={"button"} onClick={() => setOpenAddGenericObject(false)} className="btn btn-ghost">Close</button>
                        </div>
                    </Form>}
                </Formik>
            </div>
        </dialog>
    </>
}
