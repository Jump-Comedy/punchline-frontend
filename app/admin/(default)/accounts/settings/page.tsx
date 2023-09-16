"use client"
import {PageName} from "../../../../../components/page-name";
import {useSelector} from "react-redux";
import {selectAccount} from "../../../../../store/account-slice";
import {Form, Formik} from "formik";
import {SelectInput} from "../../../../../components/forms/select-input";
import {PAYMENT_STRATEGIES} from "../../../../../utils/reference";
import * as React from "react";
import {useUpdateAccountSettingsMutation} from "../../../../../store/apiSlice";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../../../../utils/toast-options";
import {TextInput} from "../../../../../components/forms/text-input";
import CountryField from "../../../../../components/forms/countries-field";
import ProvincesField from "../../../../../components/forms/provinces-field";
import CurrencyField from "../../../../../components/forms/currency-field";

export default function Page() {
    const account = useSelector(selectAccount)
    const [updateAccountSettings] = useUpdateAccountSettingsMutation()

    if (!account) return <div>Loading...</div>
    return <>
        <ToastContainer/>
        <PageName title={"Account Settings"}/>

        <Formik initialValues={ {
            paymentStrategy: account.paymentStrategy,
            replyToEmail: account.replyToEmail,
            fromEmailName: account.fromEmailName,
            country: account.country,
            province: account.province,
            paymentCurrency: account.paymentCurrency,
            orderCompleteMessage: account.orderCompleteMessage
        } } onSubmit={ async (values: any) => {
            try {
                await updateAccountSettings({id: account.id, ...values}).unwrap()
                toast.success("Settings updated", toastOptions)
            } catch (e: any) {
                toast.warning(e.data.error[0], toastOptions)
            }
        } }>{props => <Form>
            <div className={"flex flex-col gap-y-4 max-w-xs"}>
            <SelectInput label="Default settings for how you want to get paid?"
                         name="paymentStrategy" optionDisplayField="name"
                         optionValueField="id" defaultDisplay="Select an option"
                         options={ PAYMENT_STRATEGIES }/>
                <TextInput label={"Default email that customer can reply to"} name={"replyToEmail"}/>
                <TextInput label={"Default sender name that shows up in Customer Inbox for Campaign Emails"} name={"fromEmailName"}/>
                <TextInput label={"Message customer sees after they place an order."} name={"orderCompleteMessage"} textarea/>
                <CountryField />
                <CurrencyField label={"Payment Currency"} name={"paymentCurrency"}/>
                <ProvincesField/>
                <div>
                    <button className={"btn btn-primary"}>Save Settings</button>
                </div>
            </div>

        </Form>
        }</Formik>
    </>
}