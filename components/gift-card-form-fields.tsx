import {Form, Formik} from "formik";
import {SelectInput} from "./forms/select-input";
import {TextInput} from "./forms/text-input";
import {FaMinus, FaPlus} from "react-icons/fa";
import SingleImageUpload from "./forms/single-image-upload";
import * as React from "react";
import {useGetCurrenciesQuery} from "../store/apiSlice";

export type GiftCardValues = {
    title: string
    denominations: {value: number}[]
    thumbnail: string
    status: string
}


type GiftCardFormFields = {
    initialValues: GiftCardValues
    onSubmit: (values: GiftCardValues) => void
    submitButtonText: string
}
export default function GiftCardFormFields({onSubmit, initialValues, submitButtonText}: GiftCardFormFields) {
    const {data: currencies = []} = useGetCurrenciesQuery()

    return <Formik initialValues={initialValues} onSubmit={onSubmit}>{props =>
        <Form className={"flex flex-col gap-y-4 max-w-fit"}>
            <div className={"flex gap-x-6"}>
                <div className={"flex flex-col gap-y-4"}>
                    <SelectInput label={"Status"} name={"status"} options={["published", "draft"]}/>
                    <div className={"w-96"}><TextInput name={"title"} label={"Title"}/></div>
                    <TextInput label="Description" name="description" textarea />
                    <SelectInput
                        label={"Select Currency"}
                        name={`currencyCode`} optionDisplayField="name"
                        optionValueField="code"
                        defaultDisplay="Choose currency" options={currencies}/>
                    {props.initialValues.denominations.map((d, i) =>
                        <div key={i} className={"flex gap-x-4 items-end"}>
                            <TextInput label={"Denomination"} name={`denominations[${i}].value`}/>
                            <button className={"mb-3"} onClick={() => props.initialValues.denominations.splice(i, 1)}><FaMinus/></button>
                            {i === props.initialValues.denominations.length -1 && <button className={"mb-3"} onClick={() => props.initialValues.denominations.push({value: 50})}><FaPlus/></button>}
                        </div>
                    )}
                </div>
                <div>
                    {props.initialValues.thumbnail && <SingleImageUpload thumbnail={props.initialValues.thumbnail}/>}
                </div>
            </div>
            <div>
                <button className={"btn btn-primary"}>{submitButtonText}</button>
            </div>
        </Form>
    }</Formik>
}