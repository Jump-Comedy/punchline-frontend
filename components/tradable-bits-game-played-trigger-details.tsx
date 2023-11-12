"use client"
import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";
import {Message} from "./message";
import {useToastErrorHandler} from "../hooks/toast-error-handler";
import {useAddTradableBitsGamePlayedTriggerToAutomationMutation} from "../store/apiSlice";
import {ToastContainer} from "react-toastify";
import {useRouter} from "next/navigation";
import {Form, Formik} from "formik";

export type AddTradableBitsGamePlayedToAutomationValues = {
    accountId: string
    automationId: string
    tradableBitsBusinessId: string
}
export default function TradableBitsGamePlayedTriggerDetails({automationId}: {automationId: string}) {
    const account = useSelector(selectAccount)
    const [addTradableBitsGamePlayedTriggerToAutomation] = useAddTradableBitsGamePlayedTriggerToAutomationMutation()
    const router = useRouter()

    const save = useToastErrorHandler(async (values: AddTradableBitsGamePlayedToAutomationValues) => {
        await addTradableBitsGamePlayedTriggerToAutomation(values).unwrap()
        router.push(`/admin/automations/${automationId}/select-action`)
    })
    if (!account) return <div>Loading...</div>
    return <>
        <ToastContainer/>
        {!account.tradableBitsAccountId &&
            <Message message={"This account does not have a Tradable Bits Business ID setup."} type={"warning"}/>}

        {account.tradableBitsAccountId && <div>
            <Formik initialValues={ {
                automationId,
                accountId: account.id,
                tradableBitsBusinessId: account.tradableBitsAccountId
            }  } onSubmit={save}><Form>

            <p className={"mb-4"}>
            Your Tradable Bits Businesss ID is <span className={"font-bold"}>{account.tradableBitsAccountId}</span>.
            This automation will be used whenever a customer scans a QR code for this business ID.
            </p>
            <button className={"btn btn-primary"}>Confirm and Continue</button>
            </Form></Formik>

        </div>}

    </>
}