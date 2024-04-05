import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import { FormModes } from "../models/models";
import * as React from "react";

export type ProductNotificationValues = {
  id?: string;
  email: string;
  productId?: string;
};

type ProductNotificationFormFieldsProps = {
  onSubmit: (a: ProductNotificationValues) => void;
  onClose: () => void;
  initialValues: ProductNotificationValues;
  submitButtonText: string;
  mode: FormModes;
};

export default function ProductNotificationFormFields(
  props: ProductNotificationFormFieldsProps,
) {
  return (
    <Formik initialValues={props.initialValues} onSubmit={props.onSubmit}>
      {(formProps) => (
        <Form>
          <div className={"flex flex-col gap-y-4"}>
            <p>
              The email will get notified whenever there is a new order for this
              event.
            </p>
            <TextInput label={"Email"} name={"email"} />
            <div className={"modal-action"}>
              <input
                type={"submit"}
                className={"btn btn-primary"}
                value={props.submitButtonText}
              />
              <input
                type={"button"}
                className={"btn btn-ghost"}
                onClick={props.onClose}
                value={"Cancel"}
              />
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
}
