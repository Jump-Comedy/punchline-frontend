import { ProductVariant } from "@models/models";
import React, { useState } from "react";
import { Form, Formik } from "formik";
import PriceInput from "@components/forms/price-input";
import SubmitCancelActions from "@components/submit-cancel-actions";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import {
  AddGiftCardDenominationRequest,
  useAddGiftCardDenominationMutation,
} from "@store/apiSlice";
import { useErrorHandler } from "@hooks/error-handler";

type AddGiftCardDenominationProps = {
  onSuccess?: (variant: ProductVariant) => void;
  classNames?: string;
  product_id: string;
};

export default function AddGiftCardDenomination({
  classNames,
  onSuccess,
  product_id,
}: AddGiftCardDenominationProps) {
  const [submitting, setSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const account = useSelector(selectAccount);
  const [addGiftCardDenomination] = useAddGiftCardDenominationMutation();

  const handleAddGiftCardDenomination = useErrorHandler(
    async (values: AddGiftCardDenominationRequest) => {
      setSubmitting(true);
      const variant = await addGiftCardDenomination({
        ...values,
        amount: values.amount * 100,
      }).unwrap();
      setSubmitting(false);
      setShowModal(false);
      if (onSuccess) {
        onSuccess(variant);
      }
    },
    {
      onErrorHandler: () => setSubmitting(false),
      successMessage: "Denomination added",
    },
  );
  if (!account) return <div></div>;

  return (
    <>
      {showModal && (
        <dialog className="modal modal-open">
          <div className="modal-box overflow-visible">
            <Formik
              initialValues={{
                product_id,
                currency_code: "cad",
                amount: 10,
              }}
              onSubmit={handleAddGiftCardDenomination}
            >
              {(props) => (
                <Form className={"flex flex-col mb-2 gap-1"}>
                  <h3 className="font-bold text-lg">Add Denomination</h3>
                  <p className="py-2">Enter the denomination amount</p>
                  <PriceInput />
                  <div>
                    <SubmitCancelActions
                      submitLabel={"Add"}
                      submitting={submitting}
                      onCancel={() => setShowModal(false)}
                    />
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </dialog>
      )}

      <button onClick={() => setShowModal(true)} className={classNames}>
        Add Denomination
      </button>
    </>
  );
}
