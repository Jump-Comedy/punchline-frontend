"use client"
import {useGetCampaignQuery, useSendTestEmailMutation} from "../store/apiSlice";
import {Form, Formik} from "formik";
import {TextInput} from "./forms/text-input";
import {useState} from "react";
import {useAdminUser} from "../hooks/admin-user";
import {toast} from "react-toastify";
import {toastOptions} from "../utils/toast-options";

export default function SendTestEmail({campaignId}: {campaignId: string}) {
    const [open, setOpen] = useState(false)
    const {email} = useAdminUser()
    const [sendTestEmail] = useSendTestEmailMutation()

    if (!email) return <div>Loading...</div>
    return <div>
        <button onClick={() => setOpen(true)} className={"btn btn-secondary"}>Send Test Email</button>

        <dialog className={`modal ${open ? 'modal-open' : ''}`}>
            <div className="modal-box">
            <Formik initialValues={ {email} } onSubmit={async (values) => {
                try {
                    await sendTestEmail({campaignId, email: values.email}).unwrap()
                    toast.success("Test email successfully sent", toastOptions)
                    setOpen(false)
                } catch (e: any) {
                    toast.warning(e.data.error[0], toastOptions)
                }
            }
            }>{props => <Form>
                <h3 className="font-bold text-lg">Send Test Email</h3>
                <TextInput name={"email"} label={"Enter email to receive a test email"}/>
                <div className="modal-action">
                    {/* if there is a button in form, it will close the modal */}
                    <button type={"button"} className="btn btn-ghost" onClick={() => setOpen(false)}>Close</button>
                    <button className="btn btn-primary">Send Test Email</button>
                </div>
            </Form>}</Formik></div>
        </dialog>
    </div>
}