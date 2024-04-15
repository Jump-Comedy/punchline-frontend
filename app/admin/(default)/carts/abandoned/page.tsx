"use client";
import {
  useGetAbandonedCartsQuery,
  useLazyGetAbandonedCartEmailQuery,
  useSendAbandonedCartEmailMutation,
} from "../../../../../store/apiSlice";
import { Cart } from "@medusajs/medusa";
import CustomerBasicInfo from "../../../../../components/customer-basic-info";
import { formatDate } from "../../../../../utils/date";
import { TextInput } from "../../../../../components/forms/text-input";
import * as React from "react";
import { useState } from "react";
import { Form, Formik } from "formik";
import { toast, ToastContainer } from "react-toastify";
import { toastOptions } from "../../../../../utils/toast-options";
import { isEmailContent } from "../../../../../guards/isEmailContent";
import { PageName } from "../../../../../components/page-name";

type EmailValues = {
  cartId: string;
  subject: string;
  body: string;
};

export default function Page() {
  const [emailValues, setEmailValues] = useState<EmailValues>({
    subject: "",
    body: "",
    cartId: "",
  });
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [getAbandonedCartEmail] = useLazyGetAbandonedCartEmailQuery();
  const [sendAbandonedCartEmail, sendAbandonedCartEmailStatus] =
    useSendAbandonedCartEmailMutation();

  const {
    data: carts = [],
    isLoading: getAbandonedCartsIsLoading,
    refetch: refetchCarts,
  } = useGetAbandonedCartsQuery();

  const showReminderModal = async (cart: Cart) => {
    try {
      const email = await getAbandonedCartEmail(cart.id).unwrap();
      if (isEmailContent(email)) {
        setEmailValues({
          cartId: cart.id,
          body: email.body,
          subject: email.subject,
        });
        setShowEmailModal(true);
      }
    } catch (e: any) {
      toast.warning("Could not initialize send email", toastOptions);
    }
  };

  if (getAbandonedCartsIsLoading) return <div>Loading...</div>;
  return (
    <>
      <PageName title={"Abandoned Carts"} />

      {carts.length !== 0 ? (
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Items</th>
                <th>Date Abandoned</th>
                <th>Send Email</th>
              </tr>
            </thead>
            <tbody>
              {carts.map((cart: Cart) => (
                <tr key={cart.id}>
                  <td>
                    {cart.customer ? (
                      <CustomerBasicInfo customer={cart.customer} />
                    ) : (
                      cart.email
                    )}
                  </td>
                  <td>
                    {cart.items.map((item) => (
                      <div key={item.id}>{item.title}</div>
                    ))}
                  </td>
                  <td>{formatDate(cart.updated_at.toString())}</td>
                  <td>
                    {cart.metadata &&
                    cart.metadata.abandonedCartReminderSent ? (
                      <div className={"badge badge-primary"}>Reminder Sent</div>
                    ) : (
                      <button
                        onClick={(e) => showReminderModal(cart)}
                        className={"btn btn-outline"}
                      >
                        Send Reminder Email
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className={`modal ${showEmailModal ? "modal-open" : ""}`}>
            <div className="modal-box">
              <h3 className="font-bold text-lg">Send Email</h3>
              <p className="py-4">
                The following email will be sent to the customer.
              </p>
              <Formik
                enableReinitialize={true}
                initialValues={emailValues}
                onSubmit={async (values: EmailValues) => {
                  try {
                    await sendAbandonedCartEmail(values);
                    toast.success("Email sent", toastOptions);
                    setShowEmailModal(false);
                    refetchCarts();
                  } catch (e) {
                    toast.warning("Problem sending email.", toastOptions);
                  }
                }}
              >
                <Form>
                  <div className="mb-3">
                    <div className="form-control w-full max-w-xl">
                      <TextInput
                        label="Subject"
                        name="subject"
                        type="text"
                        className="input input-bordered w-full"
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="form-control">
                      <TextInput
                        label="Body"
                        name="body"
                        textarea
                        className="textarea textarea-bordered h-48 w-full max-w-xl"
                      />
                    </div>
                  </div>

                  <div className="modal-action">
                    <button
                      type={"button"}
                      className="btn btn-ghost"
                      onClick={(e) => setShowEmailModal(false)}
                    >
                      Cancel
                    </button>
                    <button type={"submit"} className={"btn btn-primary"}>
                      {sendAbandonedCartEmailStatus.isLoading
                        ? "Sending..."
                        : "Send Email"}
                    </button>
                  </div>
                </Form>
              </Formik>
            </div>
          </div>
          <ToastContainer />
        </div>
      ) : (
        <div>No abandoned carts found in the last seven days.</div>
      )}
    </>
  );
}
