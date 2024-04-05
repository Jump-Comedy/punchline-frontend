import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import { FormModes } from "../models/models";
import * as React from "react";
import Image from "next/image";
import { FileInput } from "./forms/file-input";

export type ContentBlockValues = {
  id?: string;
  title?: string;
  text?: string;
  url?: string;
  displayFormat?: string;
  thumbnail?: string;
  productId?: string;
};

type ContentBlockFormFieldsProps = {
  onSubmit: (a: ContentBlockValues) => void;
  onClose: () => void;
  initialValues: ContentBlockValues;
  submitButtonText: string;
  mode: FormModes;
};

export default function ContentBlockFormFields(
  props: ContentBlockFormFieldsProps,
) {
  return (
    <Formik initialValues={props.initialValues} onSubmit={props.onSubmit}>
      {(formProps) => (
        <Form>
          <div className={"flex flex-col gap-y-4"}>
            <p>All fields are optional, but you must enter at least one.</p>
            {props.initialValues.thumbnail && (
              <Image
                src={props.initialValues.thumbnail}
                alt={props.initialValues.title as string}
                width={200}
                height={200}
              />
            )}
            <FileInput
              label="Image"
              name="thumbnail"
              className="file-input file-input-bordered w-full max-w-xs"
            />
            <TextInput label={"Title"} name={"title"} />
            <TextInput label={"Text"} name={"text"} textarea={true} />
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
