"use client";
import * as React from "react";
import { useState } from "react";
import { FormModes } from "../models/models";
import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import { HtmlExport } from "react-email-editor";
import HtmlBuilder from "./html-builder";
import { useSelector } from "react-redux";
import { selectAccount } from "../store/account-slice";

type TemplateSheetFormFieldsProps = {
  initialValues: TemplateValues;
  onSubmit: (values: TemplateValues) => void;
  submitButtonText: string;
  mode: FormModes;
};

export type TemplateValues = {
  id?: string;
  type?: string;
  accountId?: string;
  name: string;
  text: string;
  editorContent?: string;
};

export default function TemplateFormFields({
  mode,
  onSubmit,
  initialValues,
  submitButtonText,
}: TemplateSheetFormFieldsProps) {
  const [editor, setEditor] = useState();
  const account = useSelector(selectAccount);

  const onReady = async (editor: any) => {
    setEditor(editor);
    if (initialValues.editorContent) {
      // @ts-ignore
      editor.loadDesign(JSON.parse(initialValues.editorContent));
    }
  };
  const submit = async (values: TemplateValues) => {
    // @ts-ignore
    editor.exportHtml(async (data: HtmlExport) => {
      const { design, html } = data;
      values.text = html;
      values.editorContent = JSON.stringify(design);
      values.accountId = account?.id;
      await onSubmit(values);
    });
  };
  if (!account) return <div>Loading...</div>;
  return (
    <>
      <Formik
        initialValues={initialValues}
        onSubmit={() => console.log("no op")}
      >
        {(props) => (
          <Form className={"flex flex-col gap-y-6"}>
            <TextInput name={"name"} label={"Name"} />
            <div>
              <HtmlBuilder onReady={onReady} />
            </div>
            <div className="modal-action">
              <button
                type={"button"}
                onClick={() => submit(props.values)}
                className="btn btn-primary"
              >
                {submitButtonText}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
}
