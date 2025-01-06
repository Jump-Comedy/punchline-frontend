"use client";
import { PageNameNew } from "@components/page-name-new";
import { Form, Formik } from "formik";
import { useErrorHandler } from "@hooks/error-handler";
import { RadioInput } from "@components/forms/radio-input";
import { TextInput } from "@components/forms/text-input";
import {
  CreateTipaltiPayeeRequest,
  useCreateTipaltiPayeeMutation,
  useUpdatePaymentDestinationMutation,
} from "@store/adsSlice";
import { useRouter } from "next/navigation";
import { useState } from "react";
import SubmitCancelActions from "@components/submit-cancel-actions";
import Link from "next/link";
import { FaCheck, FaX } from "react-icons/fa6";
import usePaymentDestinations from "@hooks/payment-destinations";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import { useAccount } from "@hooks/account";

export default function Page() {
  const { account, refetch: refetchAccount } = useAccount();
  const [create] = useCreateTipaltiPayeeMutation();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const { payment_destinations, refetch } = usePaymentDestinations();
  const [updatePaymentDestination] = useUpdatePaymentDestinationMutation();

  const handleSetDefaultPaymentDestination = useErrorHandler(
    async (payment_destination_id: string) => {
      if (!account) return;
      await updatePaymentDestination({
        account_id: account.id,
        payment_destination_id: payment_destination_id,
      }).unwrap();
      refetch();
      refetchAccount();
    },
    { successMessage: "Payment destination set as default" },
  );

  const handleSubmit = useErrorHandler(
    async (values: CreateTipaltiPayeeRequest) => {
      setSubmitting(true);
      const id = await create(values).unwrap();
      router.push(
        `/admin/accounts/payment/tipalti/payment-info?payment_destination_id=${id}`,
      );
    },
    { onErrorHandler: () => setSubmitting(false) },
  );
  if (!account || !payment_destinations) return <div>Loading...</div>;
  return (
    <>
      <PageNameNew title={"Payout Info"} />
      {payment_destinations.length > 0 && (
        <TableWrapper>
          <thead className="bg-gray-50">
            <tr>
              <TableColumn heading={true}>Name</TableColumn>
              <TableColumn heading={true}>Payment Method</TableColumn>
              <TableColumn heading={true}>Email</TableColumn>
              <TableColumn heading={true}>Status</TableColumn>
              <TableColumn heading={true}>Actions</TableColumn>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {payment_destinations.map((payment_destination) => (
              <tr key={payment_destination.id}>
                <TableColumn>
                  {payment_destination.description_info.name}
                  <div>
                    {account.payment_destination?.id ===
                      payment_destination.id && (
                      <div className="text-xs badge badge-primary">DEFAULT</div>
                    )}
                  </div>
                </TableColumn>
                <TableColumn>
                  {payment_destination.description_info.payment_method}
                </TableColumn>
                <TableColumn>
                  {payment_destination.description_info.email}
                </TableColumn>
                <TableColumn>
                  {payment_destination.enabled ? (
                    <FaCheck className={"text-green-600"} />
                  ) : (
                    <FaX className={"text-red-600"} />
                  )}
                </TableColumn>
                <TableColumn>
                  <div className={"flex gap-2"}>
                    <Link
                      href={`/admin/accounts/payment/tipalti/payment-info?payment_destination_id=${payment_destination.id}`}
                      className={"btn bn-secondary btn-xs"}
                    >
                      Edit
                    </Link>
                    {account.payment_destination?.id !==
                      payment_destination.id && (
                      <button
                        onClick={async () =>
                          await handleSetDefaultPaymentDestination(
                            payment_destination.id,
                          )
                        }
                        className={"btn bn-secondary btn-xs"}
                      >
                        Set as Default
                      </button>
                    )}
                  </div>
                </TableColumn>
              </tr>
            ))}
          </tbody>
        </TableWrapper>
      )}

      {payment_destinations.length === 0 && (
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
