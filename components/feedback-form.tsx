import {useState} from "react";
import {Form, Formik} from "formik";
import {TextInput} from "./forms/text-input";
import {useCreateFeedbackMutation} from "../store/apiSlice";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../utils/toast-options";

type FeedbackFormValues = {
    text: string
}
export default function FeedbackForm() {
    const [showModal, setShowModal] = useState(false)
    const [createFeedback] = useCreateFeedbackMutation()

    const sendFeedback = async (values: FeedbackFormValues) => {
        try {
            await createFeedback(values).unwrap()
            toast.success("Feedback sent - thank you!", toastOptions)
            setShowModal(false)
        } catch (e: any) {
            toast.warning(e.data.error[0], toastOptions)
        }
    }
    return <>
        <ToastContainer/>
        <button className="btn btn-xs btn-outline btn-secondary" onClick={()=> setShowModal(true)}>Send Feedback</button>
        <dialog id="my_modal_5" className={`modal modal-bottom sm:modal-middle ${showModal ? 'modal-open' : ''}`}>
            <Formik initialValues={ { text: ''  }}  onSubmit={sendFeedback}>{props =>
                <Form>
            <div className="modal-box">
                <h3 className="font-bold text-lg">Send Feedback</h3>
                <p>
                    Need a feature? See a bug? Tell us and we&apos;ll get on it.
                </p>

                        <TextInput textarea={true} name={"text"}/>


                <div className="modal-action">
                    {/* if there is a button in form, it will close the modal */}
                    <button className="btn btn-ghost btn-sm" type={"button"} onClick={() => setShowModal(false)}>Cancel</button>
                    <button className="btn btn-primary btn-sm">Submit</button>
                </div>

            </div>
                </Form>}</Formik>
        </dialog>
    </>
}