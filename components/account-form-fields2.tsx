import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import Button from "./forms/button";
import * as React from "react";
import { FormModes } from "../models/models";

type AccountFormFieldsProps2 = {
  onSubmit: (a: any) => void;
  onClose: () => void;
  initialValues: any;
  submitButtonText: string;
  mode: FormModes;
};

export default function AccountFormFields2(formProps: AccountFormFieldsProps2) {
  return (
    <Formik
      initialValues={formProps.initialValues}
      onSubmit={formProps.onSubmit}
    >
      {(props) => (
        <Form>
          <div className="mt-2">
            <TextInput label={"Name"} name={"name"} />
          </div>
          <div className={"modal-action"}>
            <Button
              onClick={formProps.onClose}
              type="button"
              className="btn btn-ghost"
            >
              Cancel
            </Button>
            <Button type="submit">{formProps.submitButtonText}</Button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
