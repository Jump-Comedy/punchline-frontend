import { Form, Formik } from "formik";
import { SelectInput } from "./forms/select-input";
import { TextInput } from "./forms/text-input";
import * as React from "react";
import { useGetRegionsQuery } from "../store/apiSlice";
import { FormModes } from "../models/models";
import { CheckboxInput } from "./forms/checkbox-input";
import DatePickerField from "./date-picker-field";
import VariantSelector, {
  SelectedVariantInfo,
} from "@components/variant-selector";
import useProduct from "@hooks/product";
import { getVariantDisplayTitle } from "@components/variant-info";

export type DiscountValues = {
  id?: string;
  regions: string[];
  code: string;
  rule: Rule;
  usage_limit: number | null;
  applyToCollection?: boolean;
  starts_at?: Date;
  ends_at?: Date;
  usage_count_strategy?: string;
  variant_ids?: string[];
  metadata?: Record<string, unknown>;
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
  productId?: string;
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
  productId,
  onClose,
  onSubmit,
  initialValues,
  submitButtonText,
  mode = FormModes.CREATE,
}: DiscountFormFieldsProps) {
  const { data: regions = [] } = useGetRegionsQuery();
  const { product } = useProduct(productId);
  if (productId && !product) return <div>Loading...</div>;

  if (!product) return <div>Loading...</div>;
  return (
    <div className={`modal-box w-full`}>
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
              {!props.values.applyToCollection && product && (
                <div className={"mt-3"}>
                  <div className={"form-control w-full"}>
                    <div className={"label-text mb-2"}>
                      Do you want to apply to specific shows? (leave blank for
                      all)
                    </div>
                    <VariantSelector
                      defaultValue={product.variants
                        .filter((v) =>
                          initialValues.variant_ids?.includes(v.id),
                        )
                        .map((v) => ({
                          id: v.id,
                          title: getVariantDisplayTitle(v, false),
                        }))}
                      isMulti={true}
                      onChange={(v) => {
                        props.setFieldValue(
                          "variant_ids",
                          (v as SelectedVariantInfo[]).map((v) => v.id),
                        );
                      }}
                      productId={product.id}
                    />
                  </div>
                </div>
              )}
              <div className="form-control w-full">
                <div className={"grid grid-cols-2 gap-x-2"}>
                  <TextInput
                    label="How much to discount?"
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
                  {FormModes.CREATE === mode && (
                    <div className="form-control w-full">
                      <SelectInput
                        label="Percentage or fixed amount?"
                        className="select w-full select-bordered"
                        name="rule.type"
                        options={["fixed", "percentage"]}
                      />
                    </div>
                  )}
                </div>
              </div>
              <div className="form-control w-full">
                <div className={"grid grid-cols-2 gap-x-2"}>
                  <TextInput
                    label="Usage Limit (blank for no limit)"
                    type="text"
                    name={"usage_limit"}
                    className="input input-bordered w-full"
                  />
                  <SelectInput
                    label="How should usage be counted?"
                    className="select w-full select-bordered"
                    name="usage_count_strategy"
                    optionValueField={"id"}
                    optionDisplayField={"name"}
                    options={[
                      {
                        id: "order",
                        name: "1 order = 1 use",
                      },
                      {
                        id: "item",
                        name: "1 ticket sold = 1 use",
                      },
                    ]}
                  />
                </div>
              </div>
              <div className="form-control w-full">
                <SelectInput
                  label="How should the discount be applied?"
                  className="select w-full select-bordered"
                  name="rule.allocation"
                  optionValueField={"id"}
                  optionDisplayField={"name"}
                  options={[
                    { id: "total", name: "Discount applied to order total" },
                    {
                      id: "item",
                      name: "Discount applied to each ticket in order",
                    },
                  ]}
                />
              </div>
              <div className={"flex flex-row gap-x-2"}>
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
              </div>
              <div className="modal-action">
                <input
                  type={"button"}
                  className={"btn btn-ghost"}
                  onClick={onClose}
                  value={"Cancel"}
                />
                <input
                  type={"submit"}
                  className={"btn btn-primary"}
                  value={submitButtonText}
                />
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
