import { Form, Formik } from "formik";
import { PriceList } from "@medusajs/medusa";
import DatePickerField from "./date-picker-field";
import { TextInput } from "./forms/text-input";
import * as React from "react";
import CurrencyField from "./forms/currency-field";

type PriceListFieldsProps = {
  onClose: () => void;
  onSubmit: (values: PriceList) => void;
  initialValues: PriceList;
  submitButtonText: string;
};
const divideBy100 = (amount: number) => amount / 100;
export default function PriceListFields({
  submitButtonText,
  onSubmit,
  initialValues,
  onClose,
}: PriceListFieldsProps) {
  return (
    <Formik
      initialValues={
        {
          ...initialValues,
          prices: initialValues.prices
            ? initialValues.prices.map((p) => ({
                ...p,
                amount: divideBy100(p.amount),
              }))
            : [],
          starts_at: initialValues.starts_at
            ? new Date(initialValues.starts_at)
            : undefined,
          ends_at: initialValues.ends_at
            ? new Date(initialValues.ends_at)
            : undefined,
        } as PriceList
      }
      onSubmit={onSubmit}
    >
      {(formProps) => (
        <Form>
          <div className={"flex flex-col gap-y-4"}>
            <TextInput name={"name"} label={"Name"} />
            <DatePickerField
              label={"Start At"}
              selected={formProps.values.starts_at}
              name={"starts_at"}
              formProps={formProps}
            />
            <DatePickerField
              label={"Ends At"}
              selected={formProps.values.ends_at}
              name={"ends_at"}
              formProps={formProps}
            />
            {!initialValues.id && (
              <div className={"flex flex-col gap-y-2"}>
                <TextInput name={"prices[0].amount"} label={"Amount"} />
                <div className={"flex gap-x-2"}>
                  <TextInput
                    name={"prices[0].min_quantity"}
                    label={"Min Qty"}
                  />
                  <TextInput
                    name={"prices[0].max_quantity"}
                    label={"Max Qty"}
                  />
                </div>

                <CurrencyField name={"prices[0].currency_code"} />
              </div>
            )}
          </div>
          <div className="modal-action">
            <button
              type={"button"}
              className="btn btn-ghost"
              onClick={(e) => onClose()}
            >
              Cancel
            </button>
            <button className={"btn btn-primary"}>{submitButtonText}</button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
