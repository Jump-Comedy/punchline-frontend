"use client"
import {Stage} from '@pixi/react';
import {Application} from '@pixi/app';
import {useState} from "react";
import {
    CreateSeatingBlockFromDimensionsInput,
    CreateSeatingBlockFromSavedStateInput,
    SeatingBlock
} from "../../../seating-map/seating-block";
import {Form, Formik} from "formik";
import {TextInput} from "../../../../components/forms/text-input";
import {Container, DisplayObject} from "pixi.js";
import {Serializable, Serialized} from "../../../seating-map/serialized";

export default function Page() {
    const [open, setOpen] = useState(false)
    const [app, setApp] = useState<Application>()
    const [saved, setSaved] = useState<Serialized[]>([])
    function load() {
        internalLoad(app?.stage as Container, saved)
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

    function save(children: DisplayObject[] | undefined) {
        let result: Serialized[] = []
        internalSave(children as Serializable[], result)
        setSaved(result)
    }
    return <><div className={"flex"}>
        <div>
            <Stage options={ {backgroundColor: '#eee'} }  onMount={setApp}></Stage>
        </div>
        <div className={"flex flex-col gap-y-4"}>
            <button className={"btn btn-primary"} onClick={() => setOpen(true)}>Add</button>
            <button className={"btn btn-secondary"} onClick={() => save(app?.stage.children)}>Save</button>
            <button className={"btn btn-secondary"} onClick={() => app?.stage.removeChildren()}>Destroy</button>
            <button className={"btn btn-secondary"} onClick={() => load()}>Load</button>
        </div>
    </div>
        <dialog className={`modal ${open ? 'modal-open' : ''}`}>
            <div className={`modal-box`}>
                <h3 className="font-bold text-lg">Hello!</h3>
                <div className="modal-action">
                    <Formik onSubmit={(values: CreateSeatingBlockFromDimensionsInput) => {
                        console.log("hi there")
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
