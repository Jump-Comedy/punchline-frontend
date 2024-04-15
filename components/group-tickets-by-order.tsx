import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import { useGroupTicketsByOrderMutation } from "../store/apiSlice";
import { ToastContainer } from "react-toastify";
import { useToastErrorHandler } from "../hooks/toast-error-handler";
import { useState } from "react";

export type GroupTicketsByOrderValues = {
  displayOrder1?: number;
  displayOrder2?: number;
  variantId: string;
};
export default function GroupTicketsByOrder({
  variantId,
  onSuccess,
}: {
  variantId: string;
  onSuccess?: () => void;
}) {
  const [groupTicketsByOrder] = useGroupTicketsByOrderMutation();
  const [open, setOpen] = useState(false);

  const onSubmit = useToastErrorHandler(
    async (values: GroupTicketsByOrderValues) => {
      console.log("here..");
      await groupTicketsByOrder(values).unwrap();
      if (onSuccess) {
        onSuccess();
      }
      setOpen(false);
    },
    "Tickets linked successfully.",
  );

  return (
    <>
      <ToastContainer />
      <button
        className={"btn btn-sm btn-primary"}
        onClick={() => setOpen(true)}
      >
        Group Tickets
      </button>
      <dialog className={`modal ${open ? "modal-open" : ""}`}>
        <div className="modal-box">
          <Formik
            initialValues={{
              variantId,
            }}
            onSubmit={onSubmit}
          >
            {(props) => (
              <Form>
                <h3 className="font-bold text-lg">Group Orders</h3>
                <p className="py-4">
                  Enter the order numbers and click submit.
                </p>
                <div className={"flex flex-col"}>
                  <TextInput
                    secondaryLabel={
                      <span className={"text-sm text-gray-500"}>
                        The order of the person who wants to join the group.
                      </span>
                    }
                    label={"Order 1"}
                    name={"displayOrderId1"}
                  />
                  <TextInput
                    secondaryLabel={
                      <span className={"text-sm text-gray-500"}>
                        The order of the person whose group the first person
                        wants to join (if joining an already existing group, any
                        order from that group will work too)
                      </span>
                    }
                    label={"Order 2"}
                    name={"displayOrderId2"}
                  />
                  <div></div>
                </div>
                <div className="modal-action">
                  <button
                    type={"button"}
                    onClick={() => setOpen(false)}
                    className={"btn btn-ghost"}
                  >
                    Cancel
                  </button>
                  <button className={"btn btn-primary"}>Group Tickets</button>
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </dialog>
    </>
  );
}
