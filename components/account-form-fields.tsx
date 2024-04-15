import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import { CheckboxInput } from "./forms/checkbox-input";
import * as React from "react";
import { useGetProductCategoriesForUserQuery } from "../store/apiSlice";

export type AccountValues = {
  cmsApiKey: string;
  cmsSecretKey: string;
  name: string;
  storeUrl: string;
  productCategoryIds: string[];
};
type AccountFormFieldsProps = {
  onSubmit: (a: AccountValues) => void;
  initialValues: AccountValues;
  submitButtonText: string;
};
export function AccountFormFields({
  onSubmit,
  initialValues,
  submitButtonText,
}: AccountFormFieldsProps) {
  const { data: topLevelCategories = [] } = useGetProductCategoriesForUserQuery(
    { topLevel: true },
  );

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
            <div className="form-control w-full max-w-xs">
              <TextInput
                label="Store URL"
                name="storeUrl"
                type="text"
                className="input input-bordered w-full max-w-xs"
              />
            </div>
          </div>
          <div className="mb-6">
            <div className="form-control w-full max-w-xs">
              <TextInput
                label="CMS API Key"
                name="cmsApiKey"
                type="text"
                className="input input-bordered w-full max-w-xs"
              />
            </div>
          </div>
          <div className="mb-6">
            <div className="form-control w-full max-w-xs">
              <TextInput
                label="CMS Secret Key"
                name="cmsSecretKey"
                type="text"
                className="input input-bordered w-full max-w-xs"
              />
            </div>
          </div>
          {topLevelCategories.map((cat) => (
            <div key={cat.id} className="form-control">
              <CheckboxInput
                label={cat.name}
                defaultChecked={props.values.productCategoryIds.some(
                  (pc) => pc === cat.id,
                )}
                name="productCategoryIds"
                value={cat.id}
              />
            </div>
          ))}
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
