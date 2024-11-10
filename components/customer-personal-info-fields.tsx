"use client";
import { TextInput } from "./forms/text-input";
import Link from "next/link";
import { FormikProps } from "formik";
import { CheckboxInput } from "./forms/checkbox-input";
import { useState } from "react";
import { AdditionalCheckoutField } from "@models/models";
import _ from "lodash";
import { SelectInput } from "@components/forms/select-input";

type CustomerPersonalInfoFieldsProps = {
  loggedIn: boolean;
  props: FormikProps<any>;
  pathname: string | null;
  storeUrl: string;
  enableCustomerLogin: boolean;
  marketingOptIn: boolean;
  additionalCheckoutFields: AdditionalCheckoutField[];
};
export default function CustomerPersonalInfoFields({
  props,
  loggedIn,
  pathname,
  storeUrl,
  enableCustomerLogin,
  marketingOptIn,
  additionalCheckoutFields,
}: CustomerPersonalInfoFieldsProps) {
  const [showTos, setShowTos] = useState(false);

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
      <dialog
        className={`${showTos ? "modal-open" : ""} modal modal-bottom sm:modal-middle  text-xs`}
      >
        <div className="modal-box">
          <div className={"flex flex-row gap-x-6 items-center"}>
            <h3 className="font-bold text-xl">Easy to Read Terms of Service</h3>
            <button
              type={"button"}
              onClick={() => setShowTos(false)}
              className="btn btn-secondary btn-md"
            >
              Close
            </button>
          </div>
          <p className={"my-2"}>
            We will send you {marketingOptIn ? "two" : "three"} emails:
          </p>
          <ol className={"list-decimal ml-4"}>
            <li className={"py-2"}>
              One with your tickets in them. This will contain a PDF and an
              invoice. You can show this email at the door.
            </li>
            <li className={"py-2"}>
              One to ask for a review of the show you just watched.
            </li>
            {!marketingOptIn && (
              <li className={"py-2"}>
                One with info about other shows{" "}
                <strong>very closely related</strong> to the one you purchased
                (usually at the same venue/city). You can click the
                &apos;Unsubscribe&apos; link in this email to never hear from us
                again. If you don&apos;t, we&apos;ll send occasional (and
                relevant) emails to you which you can unsubscribe from any time.
              </li>
            )}
          </ol>
          <p className={"my-2"}>Also note that:</p>
          <ol className={"list-decimal ml-4"}>
            <li className={"py-2"}>
              <strong>Refunds:</strong> Refunds can be requested by logging into
              your account or by replying to the order email. Service fees and
              any tax charged on service fee is not refundable.
            </li>
            <li className={"py-2"}>
              <strong>Cancellations:</strong> Cancellations are handled by the
              venue/promoter directly, you&apos;ll receive an email from them.
            </li>
            <li className={"py-2"}>
              <strong>TV/Filming:</strong> Some events are recorded and ticket
              buyers may be on TV.
            </li>
            <li className={"py-2"}>
              <strong>Privacy: </strong> We never give or sell your email or
              personal info to anyone.
            </li>
          </ol>
        </div>
      </dialog>
    </div>
  );
}
