"use client"
import SeatingChartForm from "../../../../../components/seating-chart-form";
import {PageName} from "../../../../../components/page-name";
import Link from "next/link";
import * as React from "react";
import {useEffect, useState} from "react";
import {Form, Formik} from "formik";
import {ColumnPattern, CreateSeatingBlockFromDimensionsInput, RowPattern} from "../../../../seating-map/seating-block";
import {TextInput} from "../../../../../components/forms/text-input";
import {toast} from "react-toastify";
import {toastOptions} from "../../../../../utils/toast-options";
import {useGetSeatingChartMutation, useUpdateSeatingChartMutation} from "../../../../../store/apiSlice";
import {SeatingChartContainer} from "../../../../seating-map/seating-chart-container";
import {SeatingChart} from "../../../../../models/models";
import {SelectInput} from "../../../../../components/forms/select-input";
import Image from "next/image";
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
        <button className={"btn btn-primary"} onClick={() => setOpenAddSection(true)}>Add a Seating Section</button>
        <button className={"btn btn-primary"} onClick={() => setOpenAddGenericObject(true)}>Add an Object</button>
        <SeatingChartForm seatingChartContainer={seatingChartContainer}/>
        <div className={"flex flex-col gap-y-4"}>
            <button className={"btn btn-secondary"} onClick={() => save()}>Save</button>
        </div>

        <dialog className={`modal ${openAddSection ? 'modal-open' : ''}`}>
            <div className={`modal-box`}>
                <h3 className="font-bold text-lg">Add a Section</h3>
                    <Formik onSubmit={(values: CreateSeatingBlockFromDimensionsInput) => {
                        seatingChartContainer?.addSeatingBlock(values)
                        setOpenAddSection(false)
                    } } initialValues={ {rows: 3, columns: 2, columnPattern: ColumnPattern.A_Z, rowPattern: RowPattern.NUMERIC, label: 'GA' } } >{props =>
                        <Form>
                            <div className={"w-64 mt-4"}>
                                <div className={"grid grid-cols-2 gap-4"}>
                                    <div className={"col-span-2"}><TextInput name={"label"} label={"Section Name"} placeholder={"GA"}/></div>
                                    <div><TextInput name={"rows"} label={"Rows"}/></div>
                                    <div><TextInput name={"columns"} label={"Seats"}/></div>
                                    <SelectInput name={"rowPattern"} label={"Row Pattern"} options={Object.values(RowPattern)}/>
                                    <SelectInput name={"columnPattern"} label={"Seat Pattern"} options={Object.values(ColumnPattern)}/>

                                </div>

                            </div>
                            <div className={"modal-action"}>
                                <button type={"button"} onClick={() => setOpenAddSection(false)} className="btn btn-ghost">Close</button>
                                <button className="btn btn-primary">Add Section</button>
                            </div>
                        </Form>}
                    </Formik>
            </div>
        </dialog>

        <dialog className={`modal ${openAddGenericObject ? 'modal-open' : ''}`}>
            <div className={`modal-box`}>
                <h3 className="font-bold text-lg">Add Object</h3>
                <Formik onSubmit={(values: {type: string}) => {
                    console.log("adding")
                    seatingChartContainer?.addObject({type: values.type})
                    setOpenAddGenericObject(false)
                } } initialValues={ { type: "" } } >{props =>
                    <Form>
                        <div className={"w-64 mt-4"}>
                            <div className={"grid grid-cols-2 gap-4"}>
                                <Image onClick={() => {
                                    props.values.type = 'washroom'
                                    props.submitForm()
                                }} src={'https://i.imgur.com/9PfVBCf.png'} height={100} width={100} alt={"Washroom"}/>

                                <Image onClick={() => {
                                    props.values.type = 'stage'
                                    props.submitForm()
                                }} src={'https://i.imgur.com/iFIB5c8.png'} height={100} width={100} alt={"Stage"}/>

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
