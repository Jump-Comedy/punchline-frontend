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
import { useState } from "react";
import SubmitCancelActions from "@components/submit-cancel-actions";
import usePaymentDestination from "@hooks/tipalti-payment-destination";
import Link from "next/link";
import GridItem from "@components/grid-item";
import { FaCheck, FaX } from "react-icons/fa6";
import SmallSpinner from "@components/small-spinner";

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
      {payment_destination === undefined && <SmallSpinner />}
      {payment_destination?.paymentAccountMetadata && (
        <>
          <div>
            <GridItem label={"Status"}>
              <div>
                {payment_destination.paymentAccountMetadata.isPayable ? (
                  <div className={"flex gap-2 items-center"}>
                    <FaCheck className={"text-green-600"} />
                    <div>
                      Everything is good and we can pay you. You can edit
                      payment info{" "}
                      <Link
                        href={"/admin/accounts/payment/tipalti/payment-info"}
                        className={"link"}
                      >
                        by clicking here.
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className={"flex gap-2 items-center"}>
                    <FaX className={"text-red-600"} />
                    <div>
                      You have to provide more info -{" "}
                      <Link
                        href={"/admin/accounts/payment/tipalti/payment-info"}
                        className={"link"}
                      >
                        click here.
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </GridItem>
            <GridItem label={"Entity Type"}>
              <div>{payment_destination.paymentAccountMetadata.entityType}</div>
            </GridItem>
            <GridItem label={"Name"}>
              <div>
                {payment_destination.paymentAccountMetadata.contactInformation
                  .companyName ? (
                  <div>
                    {
                      payment_destination.paymentAccountMetadata
                        .contactInformation.companyName
                    }
                  </div>
                ) : (
                  <div>
                    {
                      payment_destination.paymentAccountMetadata
                        .contactInformation.firstName
                    }{" "}
                    {
                      payment_destination.paymentAccountMetadata
                        .contactInformation.lastName
                    }
                  </div>
                )}
              </div>
            </GridItem>
            <GridItem label={"Payment Contact Email"}>
              <div>
                {
                  payment_destination.paymentAccountMetadata.contactInformation
                    .email
                }
              </div>
            </GridItem>
          </div>
        </>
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
