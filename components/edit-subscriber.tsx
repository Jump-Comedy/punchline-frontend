import * as React from "react";
import {useCallback, useEffect, useState} from "react";
import {useLazyGetSubscriberQuery, useSaveSubscriberMutation} from "../store/apiSlice";
import {Form, Formik} from "formik";
import {TextInput} from "./forms/text-input";
import CountryField from "./forms/countries-field";
import ProvincesField from "./forms/provinces-field";
import {useToastErrorHandler} from "../hooks/toast-error-handler";
import {ToastContainer} from "react-toastify";
import {Subscriber} from "../models/models";

type EditSubscriberProps = {
    subscriberId: string
    onUpdate?: () => void
}

export type SubscriberValues = {
    subscriberId: string
    city: string
    province: string
    country: string
}
export default function EditSubscriber({subscriberId, onUpdate}: EditSubscriberProps) {
    const [getSubscriber] = useLazyGetSubscriberQuery()
    const [subscriber, setSubscriber] = useState<Subscriber>()
    const [editing, setEditing] = useState(false)
    const [render, setRender] = useState(0)
    const [saveSubscriber] = useSaveSubscriberMutation()

    useEffect(() => {
        if (!editing) return
        getSubscriber(subscriberId).then(r => setSubscriber(r.data))
    }, [editing]);

    useEffect(() => {
        if (render > 0)
        getSubscriber(subscriberId).then(r => setSubscriber(r.data))
    }, [render]);

    const save = useCallback(useToastErrorHandler(async (values: SubscriberValues) => {
        await saveSubscriber(values).unwrap()
        setEditing(false)
        if (onUpdate) {
            onUpdate()
        }
        setRender(r => r + 1)
    }, "Subscriber saved"), [])

    return <>
        <button className={"link"} onClick={() => setEditing(true)}>Edit</button>
        {(subscriber && editing) && <dialog className={`modal ${editing ? 'modal-open' : ''}`}>
            <div className="modal-box">
                <Formik initialValues={ {
                    ...subscriber,
                    subscriberId: subscriber.id
                } } onSubmit={save}>{props => <Form>
                <h3 className="font-bold text-lg">{subscriber.name}</h3>
                <div className="flex flex-col gap-4">
                    <TextInput label={"City"} name={"city"}/>
                    <ProvincesField/>
                    <CountryField />
                </div>
                <div className="modal-action">
                    <div className={"flex gap-4"}>
                        <button type={"button"} className="btn" onClick={() => setEditing(false)}>Close</button>
                        <button className="btn btn-primary">Save</button>
                    </div>
                </div>
                </Form>}</Formik>
            </div>
        </dialog>}
        <ToastContainer/>
    </>
}
