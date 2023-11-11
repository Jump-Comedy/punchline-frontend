import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";
import {Form, Formik} from "formik";
import {TextInput} from "./forms/text-input";
import {useCreateAutomationMutation, useCreateSeatingChartMutation} from "../store/apiSlice";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../utils/toast-options";
import {useRouter} from "next/navigation";
import {useToastErrorHandler} from "../hooks/toast-error-handler";

type CreateAutomationValues = {
    accountId: string
    name: string
}

type CreateAutomationProps = {
    onClose: () => void

}
export default function CreateAutomation({onClose}: CreateAutomationProps) {
    const account = useSelector(selectAccount)
    const [createAutomation] = useCreateAutomationMutation()
    const router = useRouter()
    const submit =  useToastErrorHandler(async (values: CreateAutomationValues) => {
        const seatingChart = await createAutomation(values).unwrap()
        onClose()
        router.push(`/admin/automations/${seatingChart.id}/select-trigger`)
    })

    if (!account) return <div>Loading...</div>
    return <>
        <ToastContainer/>
        <dialog className={`modal modal-open`}>
            <div className="modal-box">
                <h3 className="font-bold text-lg">Create Automation</h3>
                <p className="py-4">Enter a Name</p>
                <Formik initialValues={ {name: '', accountId: account.id} } onSubmit={submit}>{props => <Form>
                    <TextInput name={"name"} label={"Name"}/>
                    <div className="modal-action">
                        <button type={"button"} className="btn btn-ghost" onClick={onClose}>Close</button>
                        <button className="btn btn-primary">Submit</button>
                    </div>
                </Form>}</Formik>
            </div>
        </dialog>

    </>
}