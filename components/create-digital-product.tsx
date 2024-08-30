import React, { useState } from "react";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import "react-datepicker/dist/react-datepicker.css";
import { Product } from "@models/models";
import { useErrorHandler } from "@hooks/error-handler";
import {
  CreateDigitalProductRequest,
  useCreateDigitalProductMutation,
} from "@store/apiSlice";
import { selectAccount } from "@store/account-slice";
import { useSelector } from "react-redux";
import CurrencyField from "@components/forms/currency-field";
import { useRouter } from "next/navigation";

type CreateEventProps = {
  onSuccess?: (product: Product) => void;
  classNames?: string;
};
export default function CreateDigitalProduct({
  classNames,
  onSuccess,
}: CreateEventProps) {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const router = useRouter();
  const [createProduct] = useCreateDigitalProductMutation();
  const account = useSelector(selectAccount);
  const handle = useErrorHandler(
    async (values: CreateDigitalProductRequest) => {
      const product = await createProduct({
        ...values,
        amount: Number(values.amount * 100),
      }).unwrap();
      if (onSuccess) {
        onSuccess(product);
      } else {
        router.push(`/admin/digital-products/${product.id}/edit`);
      }
    },
    {
      successMessage: "Digital product created",
    },
  );
  if (!account) return <div></div>;
  return (
    <>
      {showCreateModal && (
        <dialog className="modal modal-open">
          <div className="modal-box fixed h-full overflow-visible">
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
                  <h3 className="font-bold text-lg">Create Digital Product</h3>
                  <p className="py-2">
                    Enter some basic info. All of this can be changed later.
                  </p>
                  <TextInput name={"title"} label={"Product Title"} />
                  <div>
                    <div className={"flex gap-2"}>
                      <div>
                        <CurrencyField name={"currency_code"} />
                      </div>
                      <div className={"w-44"}>
                        <TextInput name={"amount"} label={"Price"} />
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="flex gap-x-2 justify-end">
                      <button
                        type={"button"}
                        className="btn"
                        onClick={() => setShowCreateModal(false)}
                      >
                        Cancel
                      </button>
                      <button type={"submit"} className="btn btn-primary">
                        Create
                      </button>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </dialog>
      )}

      <button onClick={() => setShowCreateModal(true)} className={classNames}>
        Create Product
      </button>
    </>
  );
}
