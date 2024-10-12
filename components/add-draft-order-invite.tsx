import { Form, Formik } from "formik";
import { CheckboxInput } from "./forms/checkbox-input";
import { getVariantShowtimeOnly } from "./variant-info";
import { TextInput } from "./forms/text-input";
import * as React from "react";
import { useState } from "react";
import { CreateLinkValues } from "@app/admin/(default)/events/[productId]/draft-orders/page";
import { Product } from "@models/models";
import { useCreateDraftOrderInviteMutation } from "@store/apiSlice";
import { useErrorHandler } from "@hooks/error-handler";
import SubmitCancelActions from "@components/submit-cancel-actions";
import { isUtcShowtimeInFuture } from "@jumpcomedy/utils";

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
  const [submitting, setSubmitting] = useState(false);
  const createLink = useErrorHandler(
    async (values: CreateLinkValues) => {
      setSubmitting(true);
      await createDraftOrderInvite(values).unwrap();
      setSubmitting(false);
      onComplete();
      onClose();
    },
    {
      successMessage: "Link created successfully",
      onErrorHandler: () => setSubmitting(false),
    },
  );

  const [initialValues, setInitialValues] = useState<CreateLinkValues>({
    maxTicketsPerShowPerEmail: 4,
    variantIds: [],
    maxTickets: 20,
    defaultTicketsPerShowPerEmail: 2,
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
                  {product.variants
                    .filter((v) => isUtcShowtimeInFuture(v.startsAtUtc))
                    .map((v) => (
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
                label={"Name (optional)"}
                placeholder={"So you can recognize this invite later"}
                name={"name"}
              />
              <TextInput
                label={"Maximum Tickets per Showtime per Email"}
                name={"maxTicketsPerShowPerEmail"}
              />
              <TextInput
                label={"Maximum Tickets Overall"}
                name={"maxTickets"}
              />
              <SubmitCancelActions
                submitLabel={"Create Link"}
                onCancel={() => onClose()}
                submitting={submitting}
              />
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
