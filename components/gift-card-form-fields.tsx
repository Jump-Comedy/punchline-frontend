import {Form, Formik} from "formik";
import {SelectInput} from "./forms/select-input";
import {TextInput} from "./forms/text-input";
import {FaMinus, FaPlus} from "react-icons/fa";
import SingleImageUpload from "./forms/single-image-upload";
import * as React from "react";
import {useGetCurrenciesQuery} from "../store/apiSlice";
import useProductCategories from "../hooks/product-categories";
import {useState} from "react";
import EventPreviewLinks from "./event-preview-links";
import {selectAccount} from "../store/account-slice";
import {useSelector} from "react-redux";

export type GiftCardValues = {
    id?: string
    accountId?: string
    title: string
    denominations: {id?: string, value: number}[]
    thumbnail: string
    status: string
    currencyCode?: string // only during create
    description: string
    productCategoryIds?: string[]
    handle?: string
}


type GiftCardFormFields = {
    initialValues: GiftCardValues
    onSubmit: (values: GiftCardValues) => void
    submitButtonText: string
}
export default function GiftCardFormFields({onSubmit, initialValues, submitButtonText}: GiftCardFormFields) {
    const account = useSelector(selectAccount)
    const {data: currencies = []} = useGetCurrenciesQuery()
    const productCategories = useProductCategories()
    const [render, setRender] = useState(0)

    if (!productCategories || !account) return <div>Loading...</div>
    return <Formik initialValues={ {...initialValues, accountId: account.id}}  onSubmit={onSubmit}>{props =>
        <Form className={"flex flex-col gap-y-4 max-w-fit"}>
            <div className={"flex gap-x-6"}>
                <div className={"flex flex-col gap-y-4"}>
                    <SelectInput label={"Status"} name={"status"} options={["published", "draft"]}/>
                    <div className={"w-96"}><TextInput name={"title"} label={"Title"}/></div>
                    <TextInput label="Description" name="description" textarea />
                    {!initialValues.id && <SelectInput
                        label={"Select Currency"}
                        name={`currencyCode`} optionDisplayField="name"
                        optionValueField="code"
                        defaultDisplay="Choose currency" options={currencies}/>}
                    {props.values.denominations.map((d, i) =>
                        <div key={i} className={"flex gap-x-4 items-end"}>
                            <TextInput label={"Denomination"} name={`denominations[${i}].value`}/>
                            {props.values.denominations.length > 1 && <button type={"button"} className={"mb-3"} onClick={() => {props.values.denominations.splice(i, 1); setRender(r => r+1)}}><FaMinus/></button>}
                            {i === props.values.denominations.length - 1 && <button type="button" className={"mb-3"} onClick={() => {props.values.denominations.push({value: 50}); setRender(r => r+1)}}><FaPlus/></button>}
                        </div>
                    )}

                    <SelectInput label="Optional - select a category to restrict where card can be applied"
                                                                                        name="productCategoryIds[0]" optionDisplayField="name"
                                                                                        optionValueField="id" defaultDisplay="Choose a Category"
                                                                                        options={productCategories}/>
            </div>
                <div className={"flex flex-col gap-y-4"}>
                    <EventPreviewLinks handle={initialValues.handle as string} id={initialValues.id}/>
                    {props.values.thumbnail && <SingleImageUpload thumbnail={props.values.thumbnail}/>}
                </div>
            </div>
            <div>
                <button className={"btn btn-primary"}>{submitButtonText}</button>
            </div>

        </Form>
    }</Formik>
}