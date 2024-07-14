import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import React, { useState } from "react";
import VariantSelector, {
  SelectedVariantInfo,
} from "@components/variant-selector";
import { useErrorHandler } from "@hooks/error-handler";
import { useSendPostShowTestEmailMutation } from "@store/apiSlice";

export default function SendPostShowPreviewEmail({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [sendPostShowTestEmail] = useSendPostShowTestEmailMutation();
  const handleSendPostShowTestEmail = useErrorHandler(
    async (values: { variant_id: string; email: string }) => {
      if (!values.variant_id) {
        throw new Error("Please select a show");
      }
      await sendPostShowTestEmail({
        email: values.email,
        variant_id: values.variant_id,
      }).unwrap();
      setShowPreviewModal(false);
    },
    { successMessage: "Test email sent" },
  );

  return (
    <>
      <button onClick={() => setShowPreviewModal(true)}>{children}</button>
      {showPreviewModal && (
        <dialog className="modal modal-open">
          <div className="modal-box overflow-visible">
            <h3 className="font-bold text-lg">Send Test Email</h3>
            <p className="py-4">
              Enter an email and pick a show to preview the post-show email..
            </p>

            <Formik
              onSubmit={handleSendPostShowTestEmail}
              initialValues={{
                email: "",
                variant_id: "",
              }}
            >
              {(props) => (
                <Form className={"flex flex-col gap-y-4"}>
                  <TextInput name={"email"} label={"Email"} />
                  <div>
                    <div className="label-text">Select a Show</div>
                    <VariantSelector
                      isMulti={false}
                      onChange={(
                        variant_info:
                          | SelectedVariantInfo
                          | SelectedVariantInfo[],
                      ) => {
                        if (variant_info) {
                          const info = variant_info as SelectedVariantInfo;
                          props.setFieldValue("variant_id", info.id);
                        }
                      }}
                    />
                  </div>
                  <div className="modal-action">
                    {/* if there is a button in form, it will close the modal */}
                    <button
                      className="btn"
                      onClick={() => setShowPreviewModal(false)}
                    >
                      Close
                    </button>
                    <button className={"btn btn-primary"}>
                      Send Test Email
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </dialog>
      )}
    </>
  );
}
