import { Form, Formik } from "formik";
import { CheckboxInput } from "./forms/checkbox-input";
import { getVariantShowtimeOnly } from "./variant-info";
import { TextInput } from "./forms/text-input";
import * as React from "react";
import { useState } from "react";
import { CreateLinkValues } from "@app/[locale]/admin/(default)/events/[productId]/draft-orders/page";
import { Product } from "@models/models";
import { useErrorHandler } from "@hooks/error-handler";
import SubmitCancelActions from "@components/submit-cancel-actions";
import { isUtcShowtimeInFuture } from "@jumpcomedy/utils";
import { useCreateTicketInviteMutation } from "@store/adsSlice";

export default function AddDraftOrderInvite({
  product,
  onClose,
  onComplete,
}: {
  product: Product;
  onClose: () => void;
  onComplete: () => void;
}) {
  const [createDraftOrderInvite] = useCreateTicketInviteMutation();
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

  if (!product) return <div>Loading...</div>;
  return (
    <div className="modal-box">
      <Formik
        initialValues={{
          max_tickets_per_show_per_email: 4,
          variant_ids: [],
          max_tickets: 20,
        }}
        onSubmit={createLink}
      >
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
                        name={`variant_ids`}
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
                name={"max_tickets_per_show_per_email"}
              />
              <TextInput
                label={"Maximum Tickets Overall"}
                name={"max_tickets"}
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
