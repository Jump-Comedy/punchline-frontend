import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import * as React from "react";

export type ProductCategoryValues = {
  name: string;
};
type ProductCategoryFieldsProps = {
  onSubmit: (a: ProductCategoryValues) => void;
  initialValues: ProductCategoryValues;
  submitButtonText: string;
};
export function ProductCategoryFormFields({
  onSubmit,
  initialValues,
  submitButtonText,
}: ProductCategoryFieldsProps) {
  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      {(props) => (
        <Form>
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
            <button className="btn btn-active" type="submit">
              {submitButtonText}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
