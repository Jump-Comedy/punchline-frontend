import { Form, Formik } from "formik";
import { TextInput } from "./forms/text-input";
import * as React from "react";
import { UpdateLinkValues } from "../app/admin/(default)/events/[productId]/draft-orders/page";
import { DraftOrderInvite } from "../models/models";
import { useUpdateDraftOrderInviteMutation } from "../store/apiSlice";
import { useToastErrorHandler } from "../hooks/toast-error-handler";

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
  const createLink = useToastErrorHandler(async (values: UpdateLinkValues) => {
    await updateDraftOrderInvite(values).unwrap();
    onComplete();
    onClose();
  }, "Link updated successfully");

  return (
    <div className="modal-box">
      <Formik
        initialValues={{
          id: draftOrderInvite.id,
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
