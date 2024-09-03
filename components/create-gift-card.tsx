import React, { useEffect, useState } from "react";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import "react-datepicker/dist/react-datepicker.css";
import { Product } from "@models/models";
import { useErrorHandler } from "@hooks/error-handler";
import {
  CreateGiftCardRequest,
  useCreateGiftCardProductMutation,
} from "@store/apiSlice";
import { selectAccount } from "@store/account-slice";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import SubmitCancelActions from "@components/submit-cancel-actions";
import PriceInput from "@components/forms/price-input";

type CreateGiftCardProps = {
  onSuccess?: (product: Product) => void;
  onCancel: () => void;
  is_pass: boolean;
};
export default function CreateGiftCard({
  is_pass,
  onSuccess,
  onCancel,
}: CreateGiftCardProps) {
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();
  const [createProduct] = useCreateGiftCardProductMutation();
  const account = useSelector(selectAccount);
  const handle = useErrorHandler(
    async (values: CreateGiftCardRequest) => {
      setSubmitting(true);
      const product = await createProduct({
        ...values,
        is_pass: is_pass,
        amount: Number(values.amount * 100),
      }).unwrap();
      if (onSuccess) {
        onSuccess(product);
        setSubmitting(false);
      } else {
        router.push(`/admin/gift-cards/${product.id}/edit`);
      }
    },
    {
      successMessage: is_pass ? "Pass created" : "Gift Card created",
      onErrorHandler: () => {
        setSubmitting(false);
      },
    },
  );
  if (!account) return <div></div>;
  return (
    <>
      <dialog className="modal modal-open">
        <div className="modal-box fixed  overflow-visible">
          <Formik
            initialValues={{
              title: "",
              account_id: account.id,
              currency_code: "cad",
              amount: 10,
              is_pass,
            }}
            onSubmit={handle}
          >
            {(props) => (
              <Form className={"flex flex-col mb-2 gap-1"}>
                <h3 className="font-bold text-lg">
                  {is_pass ? "Create Pass" : "Create Gift Card"}
                </h3>
                <p className="py-2">
                  Enter some basic info to create the
                  {is_pass ? " pass" : " gift card"}. All of this can be changed
                  later.
                </p>
                <TextInput name={"title"} label={"Name"} />
                <PriceInput />
                <div>
                  <SubmitCancelActions
                    submitLabel={"Create"}
                    submitting={submitting}
                    onCancel={() => onCancel()}
                  />
                </div>
              </Form>
            )}
          </Formik>
        </div>
      </dialog>
      )
    </>
  );
}
