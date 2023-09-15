import {Form, Formik} from "formik";
import {MoneyAmount} from "@medusajs/medusa";
import CurrencyField from "./forms/currency-field";
import {TextInput} from "./forms/text-input";
import * as React from "react";

type PriceFieldsProps = {
    onClose: () => void
    initialValues: MoneyAmount
    submitButtonText: string
    onSubmit: (values: MoneyAmount) => void

}
export default function PriceFields({onSubmit, submitButtonText, initialValues, onClose}: PriceFieldsProps) {
    return <Formik initialValues={initialValues} onSubmit={onSubmit}>{formProps => <Form>
        <div className={"flex flex-col gap-y-4"}>
            <TextInput name={"amount"} label={"Amount"}/>
            <CurrencyField name={"currency_code"}/>
        </div>
        <div className="modal-action">
            <button type={"button"} className="btn btn-ghost" onClick={e => onClose()}>Cancel</button>
            <button className={"btn btn-primary"}>{submitButtonText}</button>
        </div>

    </Form>}</Formik>
}