import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import * as React from "react";
import { UpdateLinkValues } from "@app/[locale]/admin/(default)/events/[productId]/draft-orders/page";
import { DraftOrderInvite } from "@models/models";
import { useUpdateDraftOrderInviteMutation } from "@store/apiSlice";
import { useErrorHandler } from "@hooks/error-handler";

export default function EditDraftOrderInvite({
  draftOrderInvite,
  onClose,
  onComplete,
}: {
  draftOrderInvite: DraftOrderInvite;
  onClose: () => void;
  onComplete: () => void;
}) {
  const [updateDraftOrderInvite] = useUpdateDraftOrderInviteMutation();
  const createLink = useErrorHandler(
    async (values: UpdateLinkValues) => {
      await updateDraftOrderInvite(values).unwrap();
      onComplete();
      onClose();
    },
    { successMessage: "Link updated successfully" },
  );

  return (
    <div className="modal-box">
      <Formik
        initialValues={{
          id: draftOrderInvite.id,
          name: draftOrderInvite.name,
          defaultTicketsPerShowPerEmail:
            draftOrderInvite.defaultTicketsPerShowPerEmail,
          maxTickets: draftOrderInvite.maxTickets,
          maxTicketsPerShowPerEmail: draftOrderInvite.maxTicketsPerShowPerEmail,
        }}
        onSubmit={createLink}
      >
        {(props) => (
          <Form>
            <div className="flex flex-col gap-x-6 gap-y-4">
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
              <div className="modal-action">
                <button
                  className={"btn btn-sm btn-ghost"}
                  onClick={() => onClose()}
                >
                  Cancel
                </button>
                <button className={"btn btn-primary btn-sm"} type={"submit"}>
                  Update Link
                </button>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
}
