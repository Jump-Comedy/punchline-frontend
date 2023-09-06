import * as React from "react";
import {ReactElement, useEffect, useState} from "react";
import AdminLayout from "../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../_app";
import {useCreateTransferMutation, useGetAllAccountsQuery} from "../../../store/apiSlice";
import {TextInput} from "../../../components/forms/text-input";
import {Form, Formik} from "formik";
import {toast, ToastContainer} from 'react-toastify';
import {toastOptions} from "../../../utils/toast-options";
import {PaymentTabs} from "../../../components/payment-tabs";
import {SelectInput} from "../../../components/forms/select-input";
import accountsToPaymentAccountOptions, {
    PaymentAccountOption
} from "../../../utils/accounts-to-payment-account-options";

type PayPeopleValues = {
    paymentDestinationId: string
    amount: number
}
const Page: NextPageWithLayout = () => {
    const [createTransfer] = useCreateTransferMutation()
    const [paymentAccountOptions, setPaymentAccountOptions] = useState<PaymentAccountOption[]>([])
    const {data: accounts} = useGetAllAccountsQuery()

    useEffect(() => {
        if (!accounts) return
        setPaymentAccountOptions(accountsToPaymentAccountOptions(accounts))
    }, [accounts])

    const pay = async (values: PayPeopleValues) => {
        const amount = values.amount * 100
        try {
            await createTransfer({amount, paymentDestinationId: values.paymentDestinationId}).unwrap()
            toast.success(`Successfully paid`, toastOptions);
        } catch(e: any) {
            toast.warning(`Problem paying`, toastOptions)
        }
    }

    if (!accounts) return <>Loading...</>
    return <>
        <PaymentTabs activeId={"pay-people"}/>
        <Formik initialValues={{
            paymentDestinationId: '',
            amount: 0
        }}
                onSubmit={pay}>{props =><Form>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <SelectInput label="Select an Account" className="select select-bordered"
                                                                                   name="paymentDestinationId" optionDisplayField="name"
                                                                                   optionValueField="id" defaultDisplay="Select an Account"
                                                                                   options={paymentAccountOptions}/>
                </div>
            </div>
            <div className="mb-6">
                <div className="form-control w-full max-w-xs">
                    <TextInput label="Amount" name="amount" type="text"
                               className="input input-bordered w-24"/>
                </div>
            </div>
            <div className="my-3">
                <button className="btn btn-primary w-full md:w-auto" type="submit">Pay</button>
            </div>
        </Form>}</Formik>
        <ToastContainer/>
    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Pay People"}>
            {page}
        </AdminLayout>
    )
}