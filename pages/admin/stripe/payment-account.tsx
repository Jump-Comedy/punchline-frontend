import {ReactElement, useEffect, useState} from "react";
import AdminLayout from "../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../_app";
import {useLazyGetPaymentAccountQuery} from "../../../store/apiSlice";
import {PaymentAccount} from "../../../models/models";
import StripeCreateAccountLinks from "../../../components/resume-stripe-payment-account-button";

const Page: NextPageWithLayout = () => {
    const [getPaymentAccount] = useLazyGetPaymentAccountQuery()
    const [paymentAccount, setPaymentAccount] = useState<PaymentAccount>()

    useEffect(() => {
        const load = async () => {
            const result = await getPaymentAccount()
            setPaymentAccount(result.data)
        }
        load();
    }, [])

    if (!paymentAccount) return <>Loading...</>
    return <>
        {paymentAccount.id && paymentAccount.details_submitted && paymentAccount.charges_enabled && <div>Your Stripe account with ID <strong>{paymentAccount.id}</strong> is active. </div>}
        {(!paymentAccount.id || !paymentAccount.details_submitted || !paymentAccount.charges_enabled) && <StripeCreateAccountLinks/>}
    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Setup Payout"}>
            {page}
        </AdminLayout>
    )
}