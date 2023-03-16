import {NextPageWithLayout} from "../../_app";
import {ReactElement, useEffect, useState} from "react";
import AdminLayout from "../../../components/layout/admin-layout";
import {useSavePaymentAccountMutation} from "../../../store/apiSlice";
import StripeCreateAccountLinks from "../../../components/resume-stripe-payment-account-button";
import {useGetPaymentAccountQuery, useLazyGetPaymentAccountQuery} from "../../../store/apiSlice";
import Head from "next/head";
import * as React from "react";

const Page: NextPageWithLayout = () => {
    const {isLoading, data: paymentAccount} = useGetPaymentAccountQuery()
    const [savePaymentAccount, result] = useSavePaymentAccountMutation()
    const [accountNotComplete, setAccountNotComplete] = useState(false)
    useEffect(() => {
        if (isLoading) {
            return;
        }
        const load = async () => {
            // @ts-ignore
            if (paymentAccount?.charges_enabled && paymentAccount?.details_submitted) {
                await savePaymentAccount(paymentAccount)
            } else {
                setAccountNotComplete(true)
            }
        }

        load()
    }, [isLoading, savePaymentAccount, paymentAccount])

    return <>
        <Head>
            <title>Pay Me</title>
        </Head>
        {result && !result.isLoading && result.isSuccess && <p>Your payments account has been successfully setup.</p>}
        {!result || result.isLoading || isLoading && <p>Processing...</p>}
        {accountNotComplete && <StripeCreateAccountLinks/> }
    </>


}
export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Setting Up Payment"}>
            {page}
        </AdminLayout>
    )
}