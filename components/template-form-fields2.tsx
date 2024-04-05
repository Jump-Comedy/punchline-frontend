"use client";
import * as React from "react";
import { useGetAccountsQuery } from "../store/apiSlice";
import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import { SelectInput } from "./forms/select-input";

type TemplateSheetFormFieldsProps = {
  initialValues: TemplateValues;
  onSubmit: (values: TemplateValues) => void;
  onClose: () => void;
};

export type TemplateValues = {
  id?: string;
  type?: string;
  accountId?: string;
  name: string;
  text: string;
  nextAction?: string;
  editorContent?: string;
};

export default function TemplateFormFields2({
  onSubmit,
  onClose,
  initialValues,
}: TemplateSheetFormFieldsProps) {
  const { data: accounts } = useGetAccountsQuery();
  if (!accounts) return <div>Loading...</div>;

  return (
    <>
      <Formik initialValues={initialValues} onSubmit={onSubmit}>
        {(props) => (
          <Form className={"flex flex-col gap-y-6"}>
            <TextInput name={"name"} label={"Name"} />
            <SelectInput
              label="Select an Account"
              name="accountId"
              optionDisplayField="name"
              optionValueField="id"
              defaultDisplay="Select an Account"
              options={accounts}
            />
            <div className="modal-action flex gap-y-4">
              <button
                type={"button"}
                className="btn btn-ghost"
                onClick={onClose}
              >
                Close
              </button>
              <button className="btn btn-primary">Save</button>
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
}
