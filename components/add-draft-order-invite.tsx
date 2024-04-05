import { Form, Formik } from "formik";
import { CheckboxInput } from "./forms/checkbox-input";
import { getVariantShowtimeOnly } from "./variant-info";
import { TextInput } from "./forms/text-input";
import Button from "./forms/button";
import * as React from "react";
import { useState } from "react";
import { CreateLinkValues } from "../app/admin/(default)/events/[productId]/draft-orders/page";
import { Product } from "../models/models";
import { useCreateDraftOrderInviteMutation } from "../store/apiSlice";
import { toast } from "react-toastify";
import { toastOptions } from "../utils/toast-options";
import { useToastErrorHandler } from "../hooks/toast-error-handler";

export default function AddDraftOrderInvite({
  product,
  onClose,
  onComplete,
}: {
  product: Product;
  onClose: () => void;
  onComplete: () => void;
}) {
  const [createDraftOrderInvite] = useCreateDraftOrderInviteMutation();

  const createLink = useToastErrorHandler(async (values: CreateLinkValues) => {
    await createDraftOrderInvite(values).unwrap();
    onComplete();
    onClose();
  }, "Link created successfully");

  const [initialValues, setInitialValues] = useState<CreateLinkValues>({
    maxTicketsPerShowPerEmail: 4,
    variantIds: [],
    maxTickets: 20,
    defaultTicketsPerShowPerEmail: 4,
  });

  if (!product) return <div>Loading...</div>;
  return (
    <div className="modal-box">
      <Formik initialValues={initialValues} onSubmit={createLink}>
        {(props) => (
          <Form>
            <div className="flex flex-col gap-x-6 gap-y-4">
              <div className={"flex flex-col"}>
                <div
                  className={
                    "block text-sm font-medium leading-6 text-gray-900"
                  }
                >
                  Which showtimes should this apply to?
                </div>
                <div>
                  {product.variants.map((v) => (
                    <CheckboxInput
                      value={v.id}
                      label={getVariantShowtimeOnly(v)}
                      key={v.id}
                      name={`variantIds`}
                    />
                  ))}
                </div>
              </div>
              <TextInput
                label={"Maximum Tickets per Showtime per Email"}
                name={"maxTicketsPerShowPerEmail"}
              />
              <TextInput
                label={"Maximum Tickets Overall"}
                name={"maxTickets"}
              />
              <TextInput
                label={"Default Value of Tickets Input Box Customer Sees"}
                name={"defaultTicketsPerShowPerEmail"}
              />
              <div className="modal-action">
                <button
                  className={"btn btn-sm btn-ghost"}
                  onClick={() => onClose()}
                >
                  Cancel
                </button>
                <button className={"btn btn-primary btn-sm"} type={"submit"}>
                  Create Link
                </button>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
