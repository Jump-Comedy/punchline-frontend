import { Form, Formik } from "formik";
import { SelectInput } from "./forms/select-input";
import { TextInput } from "./forms/text-input";
import * as React from "react";
import { useGetRegionsQuery } from "../store/apiSlice";
import { FormModes } from "../models/models";
import { CheckboxInput } from "./forms/checkbox-input";
import DatePickerField from "./date-picker-field";

export type DiscountValues = {
  id?: string;
  regions: string[];
  code: string;
  rule: Rule;
  usage_limit: number | null;
  applyToCollection?: boolean;
  starts_at?: Date;
  ends_at?: Date;
};
type Condition = {
  operator: string;
  products?: string[];
  product_collections?: string[];
};
type Rule = {
  id?: string;
  value: number;
  type?: string;
  allocation: string;
  conditions?: Condition[];
};

type DiscountFormFieldsProps = {
  onSubmit: (a: DiscountValues) => void;
  onClose: () => void;
  initialValues: DiscountValues;
  submitButtonText: string;
  mode: FormModes;
};

export const multiplyDiscountAmountsBy100 = (
  values: DiscountValues,
): DiscountValues => {
  const newValues = { ...values };
  if (values.rule.type === "fixed") {
    newValues.rule.value = values.rule.value * 100;
  } else {
    newValues.rule.value = values.rule.value * 1;
  }
  return newValues;
};

export function DiscountFormFields({
  onClose,
  onSubmit,
  initialValues,
  submitButtonText,
  mode = FormModes.CREATE,
}: DiscountFormFieldsProps) {
  const { data: regions = [] } = useGetRegionsQuery();

  return (
    <div className={`modal-box w-full md:w-4/12 max-w-full`}>
      <Formik initialValues={initialValues} onSubmit={onSubmit}>
        {(props) => (
          <Form>
            <div className={" gap-2 bg-gray-200 p-4"}>
              {FormModes.CREATE === mode && (
                <div className="form-control w-full">
                  <CheckboxInput
                    disabled={initialValues.applyToCollection}
                    label="Apply to all Events"
                    name="applyToCollection"
                    checked={props.values.applyToCollection}
                  />
                  <SelectInput
                    label="Select a Region"
                    className="select select-bordered"
                    name="regions[0]"
                    optionDisplayField="name"
                    optionValueField="id"
                    defaultDisplay="Choose a Region"
                    options={regions}
                  />
                </div>
              )}
              {FormModes.CREATE === mode && (
                <div className="form-control w-full">
                  <TextInput
                    label="Promo Code"
                    name="code"
                    type="text"
                    className="input input-bordered w-full"
                  />
                </div>
              )}
              <div className="form-control w-full">
                <TextInput
                  label="Discount"
                  name="rule.value"
                  type="text"
                  onChange={(v: any) => {
                    props.setFieldValue(
                      "rule.value",
                      v.target.value ? parseFloat(v.target.value) : "",
                    );
                  }}
                  className="input input-bordered w-full"
                />
              </div>
              <div className="form-control w-full">
                <TextInput
                  label="Usage Limit (How many orders this can be applied to - leave blank for unlimited)"
                  type="text"
                  name={"usage_limit"}
                  className="input input-bordered w-full"
                />
              </div>
              {FormModes.CREATE === mode && (
                <div className="form-control w-full">
                  <SelectInput
                    label="Select Type"
                    className="select w-full select-bordered"
                    name="rule.type"
                    options={["fixed", "percentage"]}
                  />
                </div>
              )}
              <div className="form-control w-full">
                <SelectInput
                  label="Allocation (Item discounts each ticket in order, Total discounts the order total)"
                  className="select w-full select-bordered"
                  name="rule.allocation"
                  options={["total", "item"]}
                />
              </div>
              <DatePickerField
                selected={props.values.starts_at}
                name={"starts_at"}
                formProps={props}
                label={"Start Date (optional)"}
              />
              <DatePickerField
                selected={props.values.ends_at}
                name={"ends_at"}
                formProps={props}
                label={"End Date (optional)"}
              />
              <div className="form-control w-full pt-9">
                <input
                  type={"submit"}
                  className={"btn btn-primary"}
                  value={submitButtonText}
                />
                <input
                  type={"button"}
                  className={"btn btn-ghost"}
                  onClick={onClose}
                  value={"Cancel"}
                />
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
