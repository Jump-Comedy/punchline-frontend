import { TextInput } from "./forms/text-input";
import Link from "next/link";
import { FormikProps } from "formik";
import { CheckboxInput } from "./forms/checkbox-input";
import { useEffect, useState } from "react";
import { AdditionalCheckoutField } from "@models/models";
import _ from "lodash";
import { SelectInput } from "@components/forms/select-input";
import CheckoutTermsOfService from "@components/cart/checkout-terms-of-service";
import { useCart } from "@hooks/cart";

type CustomerPersonalInfoFieldsProps = {
  loggedIn: boolean;
  props: FormikProps<any>;
  pathname: string | null;
  storeUrl: string;
  enableCustomerLogin: boolean;
  marketingOptIn: boolean;
  additionalCheckoutFields: AdditionalCheckoutField[];
  skipToc?: boolean;
};
export default function CustomerPersonalInfoFields({
  props,
  loggedIn,
  pathname,
  storeUrl,
  enableCustomerLogin,
  marketingOptIn,
  additionalCheckoutFields,
  skipToc,
}: CustomerPersonalInfoFieldsProps) {
  const [showTos, setShowTos] = useState(false);
  const [is_tos_checkbox_shown, setIsTosCheckboxShown] = useState(true);
  const cart = useCart();

  useEffect(() => {
    if (!cart || !cart.items) {
      setIsTosCheckboxShown(false);
      props.setFieldValue("termsOfService", true);
      return;
    }
    let show_checkbox = cart.items.some(
      (i) => i.variant.product.brand.is_terms_of_service_enabled,
    );
    if (skipToc) {
      show_checkbox = false;
    }
    // check the box off for the user if nothing is required of them
    if (!show_checkbox) {
      props.setFieldValue("termsOfService", true);
    }
    setIsTosCheckboxShown(show_checkbox);
  }, [cart]);

  if (!cart) return <div>Loading...</div>;
  return (
    <div className="mt-4">
      <div className="mt-1 flex flex-wrap gap-2 md:gap-2">
        <div className="form-control w-full">
          <TextInput
            required={true}
            label="First Name"
            name="firstName"
            type="text"
            readOnly={props.values.firstName && loggedIn}
            className={`input w-full ${props.values.firstName && loggedIn ? "input-disabled focus:ring-0 outline-0 border-none" : "input-bordered "}`}
          />
        </div>
        <div className="form-control w-full">
          <TextInput
            required={true}
            label="Last Name"
            name="lastName"
            type="text"
            readOnly={props.values.lastName && loggedIn}
            className={`input w-full ${props.values.lastName && loggedIn ? "input-disabled focus:ring-0 outline-0 border-none" : "input-bordered "}`}
          />
        </div>
        <div className="form-control w-full">
          <TextInput
            required={true}
            label="Email"
            name="email"
            type="text"
            autoComplete="email"
            readOnly={props.values.email && loggedIn}
            className={`input w-full ${props.values.email && loggedIn ? "input-disabled focus:ring-0 outline-0 border-none" : "input-bordered "}`}
          />
        </div>
        {_.sortBy(additionalCheckoutFields, (f) => f.display_order).map(
          (field) => (
            <div key={field.id} className="form-control w-full">
              {field.type === "text" && (
                <TextInput
                  required={
                    field.validation_schema?.rules?.find(
                      (r) => r === "required",
                    ) !== undefined
                  }
                  label={field.name}
                  name={field.id}
                  type={"text"}
                  className={`input w-full input-bordered "}`}
                />
              )}
              {field.type === "checkbox" && (
                <div>
                  <CheckboxInput
                    required={
                      field.validation_schema?.rules?.find(
                        (r) => r === "required",
                      ) !== undefined
                    }
                    defaultChecked={false}
                    value={true}
                    name={field.id}
                    label={field.name}
                  />
                </div>
              )}
              {field.type === "select" && (
                <div>
                  <SelectInput
                    required={
                      field.validation_schema?.rules?.find(
                        (r) => r === "required",
                      ) !== undefined
                    }
                    options={field.validation_schema.options}
                    optionDisplayField={"label"}
                    optionValueField={"value"}
                    name={field.id}
                    label={field.name}
                  />
                </div>
              )}
            </div>
          ),
        )}
        {enableCustomerLogin && !loggedIn && (
          <div className="mt-1 mb-1">
            <Link
              target={"_top"}
              href={`${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/mct/login/customer?returnTo=${storeUrl}${pathname}`}
              className="btn-link a-sign-in-link"
            >
              or Sign In (social logins available)
            </Link>
          </div>
        )}
        {is_tos_checkbox_shown && (
          <div>
            <CheckboxInput
              name={"termsOfService"}
              label={
                <span>
                  I agree to the{" "}
                  <Link
                    className={"underline"}
                    href={"#"}
                    onClick={(e: any) => {
                      e.preventDefault();
                      setShowTos(true);
                    }}
                  >
                    terms of service
                  </Link>{" "}
                  <span className={"text-gray-500 text-xs"}>
                    (very brief, read without leaving page)
                  </span>
                </span>
              }
            />
          </div>
        )}
        {marketingOptIn && (
          <div>
            <CheckboxInput
              name={"marketing"}
              label={
                <span>
                  Notify me of comedy shows from this creator{" "}
                  <span className={"text-gray-500 text-xs"}>
                    (very low volume email)
                  </span>
                </span>
              }
            />
          </div>
        )}
      </div>
      {showTos && (
        <CheckoutTermsOfService
          marketingOptIn={marketingOptIn}
          onClose={() => setShowTos(false)}
        />
      )}
    </div>
  );
}
