import { Form, Formik } from "formik";
import { PriceList } from "@medusajs/medusa";
import DatePickerField from "./date-picker-field";
import { TextInput } from "./forms/text-input";
import * as React from "react";
import CurrencyField from "./forms/currency-field";
import { CheckboxInput } from "@components/forms/checkbox-input";

type PriceListFieldsProps = {
  onClose: () => void;
  onSubmit: (
    values: PriceList & { apply_to_all_future_shows: boolean | undefined },
  ) => void;
  initialValues: PriceList & { apply_to_all_future_shows: boolean | undefined };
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
          apply_to_all_future_shows: false,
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
        } as PriceList & { apply_to_all_future_shows: boolean | undefined }
      }
      onSubmit={onSubmit}
    >
      {(formProps) => (
        <Form>
          <div className={"flex flex-col gap-y-4"}>
            <CheckboxInput
              value={true}
              name={"apply_to_all_future_shows"}
              label={"Apply to all currently created future shows"}
            />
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
                      Specify the cart quantity for the price to apply: leave
                      blank, set a minimum, maximum, or range.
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
                You can leave the dates blank for the price to be always active,
                set a start date, an end date, or a date range.
              </p>
              <div className={"flex flex-col md:flex-row gap-2"}>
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
