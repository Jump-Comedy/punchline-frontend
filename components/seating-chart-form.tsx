"use client"
import {Stage} from '@pixi/react';
import {Application} from '@pixi/app';
import {useEffect, useState} from "react";

import {Form, Formik} from "formik";
import {Container, DisplayObject} from "pixi.js";
import {
    CreateSeatingBlockFromDimensionsInput,
    CreateSeatingBlockFromSavedStateInput,
    SeatingBlock
} from "../app/seating-map/seating-block";
import {Serializable, Serialized} from "../app/seating-map/serialized";
import {TextInput} from "./forms/text-input";
import {useGetSeatingChartMutation, useUpdateSeatingChartMutation} from "../store/apiSlice";
import {SeatingChart} from "../models/models";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../utils/toast-options";

export default function SeatingChartForm({seatingChartId}: {seatingChartId: string}) {
    const [open, setOpen] = useState(false)
    const [app, setApp] = useState<Application>()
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
        load(seatingChart.content)
    }, [seatingChart, app])

    function load(content?: any) {
        if (!content) return
        internalLoad(app?.stage as Container, content)
    }
    async function internalLoad(stage: Container, saved: Serialized[]) {
        for (const s of saved) {
            if (s.type && s.type === 'SeatingBlock') {
                const newElement = await SeatingBlock.createSeatingBlockFromSavedState(s as CreateSeatingBlockFromSavedStateInput)
                stage.addChild(newElement)
            }
        }
    }

    function internalSave(children: Serializable[] | undefined, json: Serialized[]) {
        if (!children) return
        for (const c of children) {
            if (c.toJson) {
                const j = c.toJson()
                j.children = []
                json.push(j)
                internalSave(c.children, j.children)
            }
        }
    }

    async function save(children: DisplayObject[] | undefined) {
        let result: Serialized[] = []
        internalSave(children as Serializable[], result)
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
        <div>
            <Stage options={ {backgroundColor: '#eee'} }  onMount={setApp}></Stage>
        </div>
        <div className={"flex flex-col gap-y-4"}>
            <button className={"btn btn-primary"} onClick={() => setOpen(true)}>Add</button>
            <button className={"btn btn-secondary"} onClick={() => save(app?.stage.children)}>Save</button>
            <button className={"btn btn-secondary"} onClick={() => app?.stage.removeChildren()}>Destroy</button>
        </div>
    </div>
        <dialog className={`modal ${open ? 'modal-open' : ''}`}>
            <div className={`modal-box`}>
                <h3 className="font-bold text-lg">Hello!</h3>
                <div className="modal-action">
                    <Formik onSubmit={(values: CreateSeatingBlockFromDimensionsInput) => {
                        const block = SeatingBlock.createFromDimensions(values)
                        app?.stage.addChild(block)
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
