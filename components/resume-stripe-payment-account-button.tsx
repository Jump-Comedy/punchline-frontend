import {AccountLink} from "../models/models";
import {useRouter} from "next/router";
import {Button} from "@mui/material";
import {useLazyGetAccountLinksQuery} from "../store/apiSlice";
import * as React from "react";
import {SelectInput} from "./forms/select-input";
import {Form, Formik} from "formik";

type StripeCreateAccountLinksProps = {
    text?: string
    label?: string
}

export interface CreateAccountValues {
    currencyCode: string
    countryCode: string
    accountId?: string
}
const currencies = [{label: "Canadian Dollars", value: "cad"}, {label: "US Dollars", value: "usd"}]
const countries = [{label: "Canada", value: "CA"}, {label: "USA", value: "US"}]

export default function StripeCreateAccountLinks({text = "Your Stripe account is not setup.", label = "Setup Account"}: StripeCreateAccountLinksProps) {

    const router = useRouter()
    const [getAccountLinks] = useLazyGetAccountLinksQuery()
    const resume = async (values: CreateAccountValues) => {
        const accountLink: AccountLink = (await getAccountLinks(values)).data as AccountLink
        router.push(accountLink.url)
    }

    return <><p>{text}</p>
        <Formik initialValues={{
            currencyCode: currencies[0].value,
            countryCode: countries[0].value
        }} onSubmit={() => {}}>{props => (<Form>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <SelectInput label={"Country"} name={"countryCode"} options={countries} optionValueField="value" optionDisplayField="label" />
                </div>
            </div>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <SelectInput label={"Currency"} name={"currencyCode"} options={currencies}  optionValueField="value" optionDisplayField="label" />
                </div>
            </div>
            <div className="mb-6">
                <div className="mb-6">
                    <Button type={"button"} onClick={() => resume(props.values)} className={"btn btn-primary"}>{label}</Button>
                </div>
        </div></Form>)}</Formik>


    </>
}