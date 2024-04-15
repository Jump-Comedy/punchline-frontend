import { useState } from "react";
import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import { useCreateFeedbackMutation } from "../store/apiSlice";
import { ToastContainer } from "react-toastify";
import { useToastErrorHandler } from "../hooks/toast-error-handler";

type FeedbackFormValues = {
  text: string;
};
export default function FeedbackForm() {
  const [showModal, setShowModal] = useState(false);
  const [createFeedback] = useCreateFeedbackMutation();

  const sendFeedback = useToastErrorHandler(
    async (values: FeedbackFormValues) => {
      await createFeedback(values).unwrap();
      setShowModal(false);
    },
    "Feedback sent - thank you!",
  );
  return (
    <>
      <ToastContainer />
      <button
        className="btn btn-xs btn-outline btn-secondary"
        onClick={() => setShowModal(true)}
      >
        Send Feedback
      </button>
      <dialog
        id="my_modal_5"
        className={`modal modal-bottom sm:modal-middle ${showModal ? "modal-open" : ""}`}
      >
        <Formik initialValues={{ text: "" }} onSubmit={sendFeedback}>
          {(props) => (
            <Form>
              <div className="modal-box">
                <h3 className="font-bold text-lg">Talk to Human</h3>
                <p>
                  Need a feature? See a bug? Tell us and we&apos;ll get on it.
                </p>

                <TextInput textarea={true} name={"text"} />

                <div className="modal-action">
                  {/* if there is a button in form, it will close the modal */}
                  <button
                    className="btn btn-ghost btn-sm"
                    type={"button"}
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button className="btn btn-primary btn-sm">Submit</button>
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </dialog>
    </>
  );
}
