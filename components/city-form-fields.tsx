import { Form, Formik } from "formik";
import * as React from "react";
import Image from "next/image";
import { FileInput } from "./forms/file-input";
import { TextInput } from "./forms/text-input";

export type CityValues = {
  id?: string;
  name: string;
  slug: string;
  thumbnail: string;
};
type CityFormFieldsProps = {
  onSubmit: (a: CityValues) => void;
  initialValues: CityValues;
  submitButtonText: string;
};

export function CityFormFields({
  onSubmit,
  initialValues,
  submitButtonText,
}: CityFormFieldsProps) {
  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      {(props) => (
        <Form>
          {props.values.thumbnail && (
            <div className="mb-6">
              <Image
                src={props.values.thumbnail}
                alt={props.values.name}
                width={50}
                height={50}
              />
            </div>
          )}
          <div className="mb-6">
            <div className="form-control w-full max-w-xs">
              <FileInput
                label="Picture"
                name="thumbnail"
                className="file-input file-input-bordered w-full max-w-xs"
              />
            </div>
          </div>
          <div className="mb-6">
            <div className="form-control w-full max-w-xs">
              <TextInput
                label="Name"
                name="name"
                type="text"
                className="input input-bordered w-full max-w-xs"
              />
            </div>
          </div>
          <div className="mb-6">
            <div className="form-control w-full max-w-xs">
              <TextInput
                label="Slug"
                name="slug"
                type="text"
                className="input input-bordered w-full max-w-xs"
              />
            </div>
          </div>
          <div className="mb-6">
            <div className="mb-6">
              <button className="btn btn-active" type="submit">
                {submitButtonText}
              </button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
}
