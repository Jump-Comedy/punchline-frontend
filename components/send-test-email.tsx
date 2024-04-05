"use client";
import { useSendTestEmailMutation } from "../store/apiSlice";
import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import { useState } from "react";
import { useAdminUser } from "../hooks/admin-user";
import { useToastErrorHandler } from "../hooks/toast-error-handler";

export default function SendTestEmail({ campaignId }: { campaignId: string }) {
  const [open, setOpen] = useState(false);
  const { email } = useAdminUser();
  const [sendTestEmail] = useSendTestEmailMutation();

  const submit = useToastErrorHandler(async (values) => {
    await sendTestEmail({ campaignId, email: values.email }).unwrap();
    setOpen(false);
  }, "Test email successfully sent");

  if (!email) return <div>Loading...</div>;
  return (
    <div>
      <button onClick={() => setOpen(true)} className={"btn btn-secondary"}>
        Send Test Email
      </button>

      <dialog className={`modal ${open ? "modal-open" : ""}`}>
        <div className="modal-box">
          <Formik initialValues={{ email }} onSubmit={submit}>
            {(props) => (
              <Form>
                <h3 className="font-bold text-lg">Send Test Email</h3>
                <TextInput
                  name={"email"}
                  label={"Enter email to receive a test email"}
                />
                <div className="modal-action">
                  {/* if there is a button in form, it will close the modal */}
                  <button
                    type={"button"}
                    className="btn btn-ghost"
                    onClick={() => setOpen(false)}
                  >
                    Close
                  </button>
                  <button className="btn btn-primary">Send Test Email</button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </dialog>
    </div>
  );
}
