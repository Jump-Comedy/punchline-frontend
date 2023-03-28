import {ReactElement, useEffect, useState} from "react";
import AdminLayout from "../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../_app";
import {useLazyGetPaymentAccountQuery} from "../../../store/apiSlice";
import {PaymentAccount} from "../../../models/models";
import StripeCreateAccountLinks from "../../../components/resume-stripe-payment-account-button";
import {addError} from "../../../store/messages-slice";
import {useAppDispatch} from "../../../store/store";
import Head from "next/head";
import * as React from "react";
import {PaymentTabs} from "../../../components/payment-tabs";

const Page: NextPageWithLayout = () => {
    const [getPaymentAccount, getPaymentAccountResult] = useLazyGetPaymentAccountQuery()
    const [paymentAccount, setPaymentAccount] = useState<PaymentAccount>()
    const dispatch = useAppDispatch()

    useEffect(() => {
        const load = async () => {
            const result = await getPaymentAccount()
            if (result.error) {
                dispatch(addError(result.error))
            } else {
                setPaymentAccount(result.data)
            }
        }
        load();
    }, [getPaymentAccount, dispatch])

    if (getPaymentAccountResult.isLoading) return <>Loading...</>
    return <>
        <Head>
            <title>Setup Stripe</title>
        </Head>
        <PaymentTabs activeId={"setup-stripe"}/>
        {(!paymentAccount || !paymentAccount.id || !paymentAccount.details_submitted || !paymentAccount.charges_enabled) && <StripeCreateAccountLinks/>}
        {paymentAccount && paymentAccount.id && paymentAccount.details_submitted && paymentAccount.charges_enabled && <div>Your Stripe account with ID <strong>{paymentAccount.id}</strong> is active. </div>}
    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Setup Stripe"}>
            {page}
        </AdminLayout>
    )
}