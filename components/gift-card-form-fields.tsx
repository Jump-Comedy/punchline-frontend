import { Form, Formik } from "formik";
import { SelectInput } from "./forms/select-input";
import { TextInput } from "./forms/text-input";
import { FaMinus, FaPlus } from "react-icons/fa";
import * as React from "react";
import { useGetCurrenciesQuery } from "../store/apiSlice";
import useProductCategories from "../hooks/product-categories";
import { useState } from "react";
import EventPreviewLinks from "./event-preview-links";
import { selectAccount } from "../store/account-slice";
import { useSelector } from "react-redux";
import { CheckboxInput } from "./forms/checkbox-input";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import UpdateProductThumbnail from "./update-product-thumbnail";

export type GiftCardValues = {
  isPass: boolean;
  id?: string;
  accountId?: string;
  title: string;
  denominations: { id?: string; value: number }[];
  thumbnail: string;
  status: string;
  currencyCode?: string; // only during create
  description: string;
  productCategoryIds?: string[];
  handle?: string;
  passStartsAt?: Date;
  passEndsAt?: Date;
  inventory_quantity?: number;
  price?: number;
  reservation_option_on_checkout: boolean;
  pass_usage_limit?: number;
  rank?: number;
  manage_inventory?: boolean;
  ticketsSoldCount: number;
};

type GiftCardFormFields = {
  initialValues: GiftCardValues;
  onSubmit: (values: GiftCardValues) => void;
  submitButtonText: string;
};
export default function GiftCardFormFields({
  onSubmit,
  initialValues,
  submitButtonText,
}: GiftCardFormFields) {
  const account = useSelector(selectAccount);
  const { data: currencies = [] } = useGetCurrenciesQuery();
  const { productCategories } = useProductCategories();
  const [render, setRender] = useState(0);

  if (!productCategories || !account) return <div>Loading...</div>;
  return (
    <Formik
      initialValues={{ ...initialValues, accountId: account.id }}
      onSubmit={onSubmit}
    >
      {(props) => (
        <Form className={"flex flex-col gap-y-4 max-w-fit"}>
          <div className={"flex gap-x-6"}>
            <div className={"flex flex-col gap-y-4"}>
              <SelectInput
                label={"Status"}
                name={"status"}
                options={["published", "draft"]}
              />
              <div className={"w-96"}>
                <TextInput name={"title"} label={"Title"} />
              </div>
              <TextInput label="Description" name="description" textarea />
              {!initialValues.id && (
                <SelectInput
                  label={"Select Currency"}
                  name={`currencyCode`}
                  optionDisplayField="name"
                  optionValueField="code"
                  defaultDisplay="Choose currency"
                  options={currencies}
                />
              )}
              {!initialValues.id && (
                <CheckboxInput
                  name={"isPass"}
                  label={
                    "Is Pass? (valid for unlimited shows within certain dates)"
                  }
                  checked={props.values.isPass}
                />
              )}
              {props.values.isPass && (
                <div className={"w-64"}>
                  <CheckboxInput
                    name={"manage_inventory"}
                    value={true}
                    label={"Manage Inventory (leave unchecked for unlimited)"}
                    defaultChecked={props.values.manage_inventory}
                  />
                  {props.values.manage_inventory && (
                    <TextInput
                      label={`Total Inventory (Sold ${props.values.ticketsSoldCount})`}
                      name={`inventory_quantity`}
                    />
                  )}
                  <TextInput
                    label={"Pass Usage Limit (Leave blank for all shows)"}
                    name={`pass_usage_limit`}
                  />
                  <TextInput label={"Rank"} name={`rank`} />
                </div>
              )}

              {!props.values.isPass && (
                <>
                  {props.values.denominations.map((d, i) => (
                    <div key={i} className={"flex gap-x-4 items-end"}>
                      <TextInput
                        label={"Denomination"}
                        name={`denominations[${i}].value`}
                      />
                      {props.values.denominations.length > 1 && (
                        <button
                          type={"button"}
                          className={"mb-3"}
                          onClick={() => {
                            props.values.denominations.splice(i, 1);
                            setRender((r) => r + 1);
                          }}
                        >
                          <FaMinus />
                        </button>
                      )}
                      {i === props.values.denominations.length - 1 && (
                        <button
                          type="button"
                          className={"mb-3"}
                          onClick={() => {
                            props.values.denominations.push({ value: 50 });
                            setRender((r) => r + 1);
                          }}
                        >
                          <FaPlus />
                        </button>
                      )}
                    </div>
                  ))}
                </>
              )}
              {props.values.isPass && (
                <>
                  <div className={"w-36"}>
                    <TextInput label="Price" name="price" />
                  </div>
                  <CheckboxInput
                    name={"reservation_option_on_checkout"}
                    label={
                      "Provide option on checkout to reserve tickets for all eligible shows when purchasing this pass."
                    }
                    checked={props.values.reservation_option_on_checkout}
                  />
                  <div className="form-control w-full max-w-xs">
                    <div className={"text-sm mb-1 font-semibold"}>
                      Pass Start Date
                    </div>
                    <DatePicker
                      className={"input input-bordered"}
                      selected={props.values.passStartsAt}
                      showTimeSelect
                      autoComplete="off"
                      dateFormat={"MMM d, yyyy h:mm a"}
                      name={`passStartsAt`}
                      onChange={(date: any) => {
                        props.setFieldValue(`passStartsAt`, date);
                      }}
                    />
                  </div>
                  <div className="form-control w-full max-w-xs">
                    <div className={"text-sm mb-1 font-semibold"}>
                      Pass End Date
                    </div>
                    <DatePicker
                      selected={props.values.passEndsAt}
                      className={"input input-bordered"}
                      showTimeSelect
                      autoComplete="off"
                      dateFormat={"MMM d, yyyy h:mm a"}
                      name={`passEndsAt`}
                      onChange={(date: any) => {
                        props.setFieldValue(`passEndsAt`, date);
                      }}
                    />
                  </div>
                </>
              )}

              <SelectInput
                label="Optional - select a category to restrict where this can be applied"
                name="productCategoryIds[0]"
                optionDisplayField="name"
                optionValueField="id"
                defaultDisplay="Choose a Category"
                options={productCategories}
              />

              <TextInput
                textarea={true}
                name="add_to_cart_message"
                label={"Add to Cart Message"}
                placeholder={
                  "This message is displayed in a popup when hitting the Add To Cart button. Leave blank to avoid showing this."
                }
              />
            </div>
            <div className={"flex flex-col gap-y-4"}>
              <EventPreviewLinks
                isGiftCard={true}
                handle={initialValues.handle as string}
                id={initialValues.id}
              />
              <UpdateProductThumbnail formProps={props} />
            </div>
          </div>
          <div>
            <button className={"btn btn-primary"}>{submitButtonText}</button>
          </div>
        </Form>
      )}
    </Formik>
  );
}
