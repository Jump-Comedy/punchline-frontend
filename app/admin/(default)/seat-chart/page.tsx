"use client"
import {Stage} from '@pixi/react';
import {Application} from '@pixi/app';
import {useState} from "react";
import {SeatingBlock} from "../../../seating-map/seating-block";
import {Form, Formik} from "formik";
import {TextInput} from "../../../../components/forms/text-input";

type SeatGroup = {
    seats: number
}

type CircleSeatGroup = SeatGroup & {

}

export default function Page() {
    const [open, setOpen] = useState(false)
    const [app, setApp] = useState<Application>()
/*    function snap(obj: DragObject) {
        obj.position.x = Math.min(Math.max(obj.position.x, 0), app?.screen?.width as number)
        obj.position.y = Math.min(Math.max(obj.position.y, 0), app?.screen?.height as number)
    }*/
    function save(children: any[] | undefined) {
        if (!children) return
        for (const c of children) {
            console.log(c.toJson ? c.toJson() : "")
            save(c.children)
        }
    }
    return <><div className={"flex"}>
        <div>
            <Stage options={ {backgroundColor: '#eee'} }  onMount={setApp}></Stage>
        </div>
        <div>
            <button className={"btn btn-primary"} onClick={() => setOpen(true)}>Add</button>
            <button className={"btn btn-secondary"} onClick={() => save(app?.stage.children)}>Save</button>
        </div>
    </div>
        <dialog className={`modal ${open ? 'modal-open' : ''}`}>
            <div className={`modal-box`}>
                <h3 className="font-bold text-lg">Hello!</h3>
                <div className="modal-action">
                    <Formik onSubmit={(values: any) => {
                        console.log("hi there")
                        const block = new SeatingBlock({...values})
                        app?.stage.addChild(block)
                        setOpen(false)
                    } } initialValues={ {rows: 3, columns: 10} } >{props =>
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
