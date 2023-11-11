"use client"
import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";
import {Message} from "./message";
import {useToastErrorHandler} from "../hooks/toast-error-handler";
import {useAddTradableBitsGamePlayedTriggerToAutomationMutation} from "../store/apiSlice";
import {ToastContainer} from "react-toastify";
import {useRouter} from "next/navigation";

export default function TradableBitsGamePlayedTriggerDetails({automationId}: {automationId: string}) {
    const account = useSelector(selectAccount)
    const [addTradableBitsGamePlayedTriggerToAutomation] = useAddTradableBitsGamePlayedTriggerToAutomationMutation()
    const router = useRouter()

    const save = useToastErrorHandler(async () => {
        await addTradableBitsGamePlayedTriggerToAutomation({accountId: account?.id as string, automationId})
        router.push(`/admin/automations/${automationId}/select-action`)
    })
    if (!account) return <div>Loading...</div>
    return <>
        <ToastContainer/>
        {!account.tradableBitsAccountId &&
            <Message message={"This account does not have a Tradable Bits Business ID setup."} type={"warning"}/>}

        {account.tradableBitsAccountId && <div>
            <p className={"mb-4"}>
            Your Tradable Bits Businesss ID is <span className={"font-bold"}>{account.tradableBitsAccountId}</span>.
            This automation will be used whenever a customer scans a QR code for this business ID.
            </p>
            <button onClick={save} className={"btn btn-primary"}>Confirm and Continue</button>

        </div>}

    </>
}