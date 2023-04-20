import * as React from "react";
import {ReactElement, useEffect, useState} from "react";
import Head from "next/head";
import {useRouter} from "next/router";
import {NextPageWithLayout} from "../../../../_app";
import {
    useUpdatePaymentDestinationBasedOnStripeMutation
} from "../../../../../store/apiSlice";
import {PaymentDestination} from "../../../../../models/models";
import AdminLayout from "../../../../../components/layout/admin-layout";
import Link from "next/link";

const Page: NextPageWithLayout = () => {
    const router = useRouter()
    const {accountId, paymentAccountId} = router.query
    const [accountComplete, setAccountComplete] = useState(false)
    const [updatePaymentDestinationBasedOnStripe] = useUpdatePaymentDestinationBasedOnStripeMutation()
    useEffect(() => {
        if (!accountId || !paymentAccountId) return;
        const load = async () => {

            const paymentDestination = await updatePaymentDestinationBasedOnStripe({accountId: accountId as string, paymentAccountId: paymentAccountId as string}).unwrap()
            // @ts-ignore
            if (paymentDestination.paymentAccount &&
                paymentDestination.paymentAccount.charges_enabled &&
                paymentDestination.paymentAccount.details_submitted) {
                setAccountComplete(true)
            } else {
                setAccountComplete(false)
            }
        }

        load()
    }, [accountId, paymentAccountId])

    return <>
        <Head>
            <title>New Account Setup</title>
        </Head>
        {accountComplete && <div>Your payments account has been successfully setup. <Link href={"/admin/accounts/payment"}>View all accounts</Link></div>}
        {!accountComplete && <div>
            Your payment account was created but you need to provide more information to Stripe before receiving payments.
        </div> }
    </>


}
export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Checking Account Status"}>
            {page}
        </AdminLayout>
    )
}