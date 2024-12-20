"use client";
import { PageNameNew } from "@components/page-name-new";
import { Form, Formik } from "formik";
import { useErrorHandler } from "@hooks/error-handler";
import { RadioInput } from "@components/forms/radio-input";
import { TextInput } from "@components/forms/text-input";
import {
  CreateTipaltiPayeeRequest,
  useCreateTipaltiPayeeMutation,
} from "@store/adsSlice";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import SubmitCancelActions from "@components/submit-cancel-actions";
import usePaymentDestination from "@hooks/tipalti-payment-destination";
import Link from "next/link";

export default function Page() {
  const account = useSelector(selectAccount);
  const [create] = useCreateTipaltiPayeeMutation();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const { payment_destination } = usePaymentDestination();
  const handleSubmit = useErrorHandler(
    async (values: CreateTipaltiPayeeRequest) => {
      setSubmitting(true);
      await create(values).unwrap();
      router.push(`/admin/accounts/payment/tipalti/payment-info`);
    },
    { onErrorHandler: () => setSubmitting(false) },
  );
  if (!account) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Payout Info"} />
      {payment_destination && payment_destination.enabled && (
        <div>
          You have successfully configured your payout information and payouts
          are enabled.{" "}
          <Link
            href={"/admin/accounts/payment/tipalti/payment-info"}
            className={"link"}
          >
            Click here
          </Link>{" "}
          to view or update it.
        </div>
      )}
      {payment_destination && !payment_destination.enabled && (
        <div>
          You need to provide a little bit more information before payouts are
          enabled.{" "}
          <Link
            href={"/admin/accounts/payment/tipalti/payment-info"}
            className={"link"}
          >
            Click here
          </Link>{" "}
          to continue.
        </div>
      )}
      {payment_destination === null && (
        <>
          <p className={"mb-4"}>Please enter some basic info to get started.</p>
          <Formik
            onSubmit={handleSubmit}
            initialValues={{
              entity_type: "",
              first_name: "",
              last_name: "",
              company_name: "",
              account_id: account.id,
            }}
          >
            {(props) => (
              <Form>
                <div className={"flex flex-col gap-3 max-w-md"}>
                  <RadioInput
                    label={"I'm being paid as an individual"}
                    name={"entity_type"}
                    value={"INDIVIDUAL"}
                  />
                  <RadioInput
                    label="I represent a company"
                    name={"entity_type"}
                    value={"COMPANY"}
                  />
                  {props.values.entity_type === "INDIVIDUAL" && (
                    <>
                      <TextInput name={"first_name"} label={"First Name"} />
                      <TextInput name={"last_name"} label={"Last Name"} />
                    </>
                  )}
                  {props.values.entity_type === "COMPANY" && (
                    <>
                      <TextInput name={"company_name"} label={"Company Name"} />
                    </>
                  )}
                  {props.values.entity_type !== "" && (
                    <div className={"flex justify-end"}>
                      <SubmitCancelActions
                        onCancel={() => router.push("/admin/dashboard")}
                        submitting={submitting}
                        submitLabel={"Next"}
                      />
                    </div>
                  )}
                </div>
              </Form>
            )}
          </Formik>
        </>
      )}
    </>
  );
}
