import {NextPageWithLayout} from "../../_app";
import {ReactElement, useEffect, useState} from "react";
import AdminLayout from "../../../components/layout/admin-layout";
import StripeCreateAccountLinks from "../../../components/resume-stripe-payment-account-button";
import {useGetPaymentAccountStatusQuery} from "../../../store/apiSlice";
import {useRouter} from "next/router";

const Page: NextPageWithLayout = () => {
    const router = useRouter()
    const {isLoading, data: paymentAccount} = useGetPaymentAccountStatusQuery()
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
    }, [isLoading])

    return  <>{accountNotComplete && <StripeCreateAccountLinks/>}</>
}
export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Checking Account Status"}>
            {page}
        </AdminLayout>
    )
}