import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";
import {useAddActionToAutomationMutation, useGetAutomationQuery} from "../store/apiSlice";
import {Form, Formik} from "formik";
import {useToastErrorHandler} from "../hooks/toast-error-handler";
import {TextInput} from "./forms/text-input";
import {useRouter} from "next/navigation";
import {getActionValue} from "./send-email-action-details";

export type AddEmailActionValues = {
    type: string
    accountId: string
    automationId: string
    winnerDiscountValue: string
    marketingOptInDiscountPercentage: string
    winnerPromoCodeDescription: string
    marketingOptInPromoCodeDescription: string
}

export default function SendContestPrizeActionDetails({automationId}: {automationId: string}) {
    const account = useSelector(selectAccount)
    const {data: automation} = useGetAutomationQuery(automationId)
    const [addActionToAutomation] = useAddActionToAutomationMutation()
    const router = useRouter()

    const save = useToastErrorHandler(async (values: AddEmailActionValues) => {
        await addActionToAutomation(values).unwrap()
        router.push("/admin/automations")
    })


    if (!automation || !account) return <div>Loading...</div>
    return <div>
        <Formik initialValues={
            {
                type: "send-contest-prize-email",
                accountId: account.id,
                winnerDiscountValue: getActionValue(automation, "winnerDiscountValue"),
                marketingOptInDiscountPercentage: getActionValue(automation, "marketingOptInDiscountPercentage"),
                winnerPromoCodeDescription: getActionValue(automation, "winnerPromoCodeDescription"),
                marketingOptInPromoCodeDescription: getActionValue(automation, "marketingOptInPromoCodeDescription"),
                automationId: automation.id,
            }
        } onSubmit={save}><Form className={"flex flex-col gap-y-4 max-w-md"}>
            <TextInput name={"winnerDiscountValue"} label={"Winner Promo Code Value"}/>
            <TextInput name={"winnerPromoCodeDescription"} label={"Winner Promo Code Description"}/>

            <TextInput name={"marketingOptInDiscountPercentage"} label={"Marketing Opt In Promo Code Percentage"}/>
            <TextInput name={"marketingOptInPromoCodeDescription"} label={"Marketing Opt In Promo Code Description"}/>
            <div>
                <button className={"btn btn-primary"}>Save</button>
            </div>
        </Form></Formik>
    </div>


}
