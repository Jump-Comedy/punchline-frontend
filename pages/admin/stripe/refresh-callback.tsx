import {NextPageWithLayout} from "../../_app";
import {ReactElement, useEffect, useState} from "react";
import AdminLayout from "../../../components/layout/admin-layout";
import StripeCreateAccountLinks from "../../../components/resume-stripe-payment-account-button";
import {
    useGetPaymentAccountQuery,
} from "../../../store/apiSlice";
import {useRouter} from "next/router";
import Head from "next/head";
import * as React from "react";

const Page: NextPageWithLayout = () => {
    const router = useRouter()
    const {isLoading, data: paymentAccount} = useGetPaymentAccountQuery()
    const [accountNotComplete, setAccountNotComplete] = useState(false)

    useEffect(() => {
        if (isLoading) {
            return;
        }
        const load = async () => {
            // @ts-ignore
            if (paymentAccount?.charges_enabled) {
                router.push("/admin/stripe/payment-account")
            } else {
                setAccountNotComplete(true)
            }
        }

        load()
    }, [isLoading, paymentAccount, router])

    return  <>
        <Head>
            <title>Pay Me</title>
        </Head>
        {accountNotComplete && <StripeCreateAccountLinks/>}</>
}
export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Checking Account Status"}>
            {page}
        </AdminLayout>
    )
}