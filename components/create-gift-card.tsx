import React, { useState } from "react";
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
import CurrencyField from "@components/forms/currency-field";
import { useRouter } from "next/navigation";
import SmallSpinner from "@components/small-spinner";

type CreateGiftCardProps = {
  onSuccess?: (product: Product) => void;
  classNames?: string;
};
export default function CreateGiftCard({
  classNames,
  onSuccess,
}: CreateGiftCardProps) {
  const [submitting, setSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();
  const [createProduct] = useCreateGiftCardProductMutation();
  const [date, setDate] = useState<Date>();
  const account = useSelector(selectAccount);
  const handle = useErrorHandler(
    async (values: CreateGiftCardRequest) => {
      setSubmitting(true);
      const product = await createProduct({
        ...values,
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
      successMessage: "Gift Card created",
      onErrorHandler: () => {
        setSubmitting(false);
      },
    },
  );
  if (!account) return <div></div>;
  return (
    <>
      {showModal && (
        <dialog className="modal modal-open">
          <div className="modal-box h-full overflow-visible">
            <Formik
              initialValues={{
                title: "",
                account_id: account.id,
                currency_code: "cad",
                amount: 10,
              }}
              onSubmit={handle}
            >
              {(props) => (
                <Form className={"flex flex-col mb-2 gap-1"}>
                  <h3 className="font-bold text-lg">Create Gift Card</h3>
                  <p className="py-2">
                    Enter some basic info to create the gift card. All of this
                    can be changed later.
                  </p>
                  <TextInput name={"title"} label={"Gift Card Name"} />
                  <div>
                    <div className={"flex gap-2"}>
                      <div>
                        <CurrencyField name={"currency_code"} />
                      </div>
                      <div className={"w-32"}>
                        <TextInput name={"amount"} label={"Price"} />
                      </div>
                    </div>
                  </div>
                  <div>
                    {submitting && (
                      <div className="flex gap-x-2 justify-end">
                        <SmallSpinner />
                      </div>
                    )}
                    {!submitting && (
                      <div className="flex gap-x-2 justify-end">
                        {/* if there is a button in form, it will close the modal */}
                        <button
                          type={"button"}
                          className="btn"
                          onClick={() => setShowModal(false)}
                        >
                          Cancel
                        </button>
                        <button type={"submit"} className="btn btn-primary">
                          Create
                        </button>
                      </div>
                    )}
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </dialog>
      )}

      <button onClick={() => setShowModal(true)} className={classNames}>
        Create Gift Card (Beta)
      </button>
    </>
  );
}
