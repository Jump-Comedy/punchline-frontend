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
  useEffect(() => {
    if (payment_destination === undefined) return;
    if (payment_destination === null) {
      // nothing setup, stay here
      console.log("staying here...");
    } else if (payment_destination.enabled) {
      console.log("things are already setup");
      // things are setup, take them somewhere else?
    } else {
      // stuff needs to be setup
      router.push(`/admin/accounts/payment/tipalti/payment-info`);
    }
  }, [payment_destination]);
  if (!account) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Enter Entity Information"} />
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
  );
}
