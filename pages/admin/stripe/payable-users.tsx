import * as React from "react";
import {ReactElement} from "react";
import AdminLayout from "../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../_app";
import {useCreateTransferMutation, useGetPayableUsersQuery} from "../../../store/apiSlice";
import {User} from "@medusajs/medusa";
import {TextInput} from "../../../components/forms/text-input";
import {Form, Formik} from "formik";
import {isPaymentAccount, PaymentAccount} from "../../../models/models";
import {toast, ToastContainer} from 'react-toastify';
import Head from "next/head";
import {toastOptions} from "../../../utils/toast-options";
import {PaymentTabs} from "../../../components/payment-tabs";

const Page: NextPageWithLayout = () => {
    const {data: users = [], isLoading} = useGetPayableUsersQuery()
    const [createTransfer] = useCreateTransferMutation()

    const currency = (user: User): string | undefined => {
        if (isPaymentAccount(user.metadata.paymentAccount)) {
            return user.metadata.paymentAccount.default_currency
        }
        return undefined
    }

    const pay = async (idx: number, values: any) => {
        const amount = parseInt(values.amount[idx]) * 100
        const user = users[idx]
        let accountId = undefined
        const paymentAccount = user.metadata.paymentAccount;
        if (isPaymentAccount(paymentAccount)) {
            accountId = paymentAccount.id
        }
        const payload = {amount, userId: user.id, accountId}
        try {
            const result = await createTransfer(payload)
            toast.success(`Successfully paid ${user.email}`, toastOptions);
        } catch(e) {
            toast.warning(`Problem paying ${user.email}:  ${e}`, toastOptions)
        }
    }

    if (isLoading) return <>Loading...</>
    return <>
        <PaymentTabs activeId={"pay-people"}/>
        {isLoading && <>Loading...</>}
        <Formik initialValues={{
        amount: []
    }} onSubmit={() => {
    }
    }>{props => (
        <Form>
            <Head>
                <title>Pay Users</title>
            </Head>
            <div className="overflow-x-auto">
            <ToastContainer/>
        <table className="table w-full">
            <thead>
            <tr>
                <th>Email</th>
                <th>Amount</th>
                <th>Currency</th>
                <th>Pay</th>
            </tr>
            </thead>
            <tbody>
            {users.map((item: User, idx) => <tr key={item.id}>
                <td>{item.email}</td>
                <td>
                    <TextInput name={`amount.${idx}`} type="text" className="input input-bordered w-full max-w-xs"/>
                </td>
                <td>
                    {currency(item)}
                </td>
                <td><button type={"button"} onClick={() => pay(idx, props.values)} disabled={currency(item) === undefined} className="btn">Pay</button></td>
            </tr>)}
            </tbody>
        </table>
    </div></Form>)}</Formik></>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Pay People"}>
            {page}
        </AdminLayout>
    )
}