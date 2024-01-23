import * as React from "react";
import {useCallback, useState} from "react";
import {useGetSubscriberQuery, useSaveSubscriberMutation} from "../store/apiSlice";
import {Form, Formik} from "formik";
import {TextInput} from "./forms/text-input";
import CountryField from "./forms/countries-field";
import ProvincesField from "./forms/provinces-field";
import {useToastErrorHandler} from "../hooks/toast-error-handler";
import {ToastContainer} from "react-toastify";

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
    const {data: subscriber, refetch} = useGetSubscriberQuery(subscriberId)
    const [editing, setEditing] = useState(false)
    const [saveSubscriber] = useSaveSubscriberMutation()

    const save = useCallback(useToastErrorHandler(async (values: SubscriberValues) => {
        await saveSubscriber(values).unwrap()
        setEditing(false)
        if (onUpdate) {
            onUpdate()
        }
        refetch()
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
                    <CountryField />
                    <ProvincesField/>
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
