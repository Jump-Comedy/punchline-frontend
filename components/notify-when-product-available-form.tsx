import { ToastContainer } from "react-toastify";
import { Message } from "./message";
import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import useLocationInfo from "../hooks/location-info";
import { useState } from "react";
import { LocationResult } from "../models/models";
import { useToastErrorHandler } from "../hooks/toast-error-handler";
import { useCreateProductAvailableNotificationMutation } from "../store/apiSlice";

export type NotifyWhenProductAvailableValues = {
  name: string;
  email: string;
  productId: string;
  locationInfo?: LocationResult;
};

export default function NotifyWhenProductAvailableForm({
  productId,
}: {
  productId: string;
}) {
  const locationInfo = useLocationInfo();
  const [success, setSuccess] = useState(false);
  const [createProductAvailableNotification] =
    useCreateProductAvailableNotificationMutation();

  const onSubmit = useToastErrorHandler(
    async (values: NotifyWhenProductAvailableValues) => {
      values.locationInfo = locationInfo;
      await createProductAvailableNotification(values).unwrap();
      setSuccess(true);
    },
  );

  return (
    <Formik
      initialValues={{ productId, name: "", email: "" }}
      onSubmit={onSubmit}
    >
      {success ? (
        <div className={"mt-2"}>
          <Message
            message={"We'll notify you when tickets are available."}
            type={"success"}
            title={"Thank you"}
          />
        </div>
      ) : (
        <Form className={"flex flex-col gap-y-4"}>
          <ToastContainer />
          <div
            className={"flex flex-col gap-y-2 max-w-xs bg-gray-100 rounded p-4"}
          >
            <TextInput label={"Name"} name={"name"} />
            <TextInput label={"Email"} type={"email"} name={"email"} />
            <div className={"flex"}>
              <button className={"btn btn-primary"} type={"submit"}>
                Notify Me When Available
              </button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
}
