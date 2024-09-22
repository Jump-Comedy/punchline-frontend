import { Form, Formik } from "formik";
import { MoneyAmount } from "@medusajs/medusa";
import CurrencyField from "./forms/currency-field";
import { TextInput } from "./forms/text-input";
import * as React from "react";

type PriceFieldsProps = {
  onClose: () => void;
  initialValues: MoneyAmount;
  submitButtonText: string;
  onSubmit: (values: MoneyAmount) => void;
};
const divideBy100 = (amount: number) => amount / 100;
export default function PriceFields({
  onSubmit,
  submitButtonText,
  initialValues,
  onClose,
}: PriceFieldsProps) {
  return (
    <Formik
      initialValues={
        {
          ...initialValues,
          amount: divideBy100(initialValues.amount),
        } as MoneyAmount
      }
      onSubmit={onSubmit}
    >
      {(formProps) => (
        <Form className={"flex flex-col gap-y-4"}>
          <div className={"flex flex-col gap-y-4"}>
            <div className={"flex gap-x-2"}>
              <CurrencyField name={"currency_code"} />

              <TextInput name={"amount"} label={"Amount"} />
            </div>
          </div>
          <div className={"flex flex-col"}>
            <p className={"text-xs gap-y-2"}>
              Specify how many items the customer has to buy for the price to
              apply: leave blank for any or set a minimum, maximum, or range.
            </p>
            <div className={"flex gap-x-2"}>
              <TextInput name={"min_quantity"} label={"Min Qty"} />
              <TextInput name={"max_quantity"} label={"Max Qty"} />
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
