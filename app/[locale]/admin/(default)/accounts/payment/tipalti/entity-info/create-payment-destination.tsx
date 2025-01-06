"use client";
import { Form, Formik } from "formik";
import { RadioInput } from "@components/forms/radio-input";
import { TextInput } from "@components/forms/text-input";
import { CreateTipaltiPayeeRequest, useCreateTipaltiPayeeMutation } from "@store/adsSlice";
import { useRouter } from "next/navigation";
import { useState } from "react";
import SubmitCancelActions from "@components/submit-cancel-actions";
import { useErrorHandler } from "@hooks/error-handler";
import { useAccount } from "@hooks/account";
import { FaX } from "react-icons/fa6";

interface Props {
  onClose: () => void;
}

export default function CreatePaymentDestination({ onClose }: Props) {
  const { account } = useAccount();
  const [create] = useCreateTipaltiPayeeMutation();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = useErrorHandler(
    async (values: CreateTipaltiPayeeRequest) => {
      setSubmitting(true);
      const id = await create(values).unwrap();
      router.push(
        `/admin/accounts/payment/tipalti/payment-info?payment_destination_id=${id}`,
      );
      onClose();
      setSubmitting(false);
    },
    { onErrorHandler: () => setSubmitting(false) },
  );

  if (!account) return null;

  return (
    <div className="modal modal-open">
        <div className="modal-box">
            <div className="flex gap-2 justify-between">
            <h3 className="text-lg font-bold mb-4">Create Payment Destination</h3>
                <FaX onClick={() => onClose()} className="cursor-pointer" />
            </div>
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
                        onCancel={() => onClose()}
                        submitting={submitting}
                        submitLabel={"Next"}
                      />
                    </div>
                  )}
                </div>
              </Form>
            )}
      </Formik>
      </div>
    </div>
  );
} 