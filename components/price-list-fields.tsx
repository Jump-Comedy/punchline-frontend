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
            <TextInput
              name={"name"}
              label={"Name (the customer sees this)"}
              placeholder={"E.g., Early Bird"}
            />

            {!initialValues.id && (
              <>
                <div className={"flex flex-col gap-y-2"}>
                  <div className={"flex gap-x-2"}>
                    <CurrencyField name={"prices[0].currency_code"} />

                    <TextInput name={"prices[0].amount"} label={"Amount"} />
                  </div>
                </div>
                <div>
                  <div className={"flex flex-col"}>
                    <p className={"text-xs gap-y-2"}>
                      The quantity needing to be added to cart for price to
                      apply. You can specify neither, a minimum or a maximum.
                    </p>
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
                  </div>
                </div>
              </>
            )}
            <div className={"flex flex-col"}>
              <p className={"text-xs"}>
                The dates when this price is active. You can specify neither
                (price is always active) or start date (price active from that
                date on) or just the end date (price available until that date).
              </p>
              <div className={"flex gap-x-2"}>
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
              </div>
            </div>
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
