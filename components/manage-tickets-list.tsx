import { Form, Formik } from "formik";
import React, { useRef, useState } from "react";
import { Ticket } from "@models/models";
import { Order } from "@medusajs/medusa";
import { TextInput } from "@components/forms/text-input";
import SubmitCancelActions from "@components/submit-cancel-actions";
import { useErrorHandler } from "@hooks/error-handler";
import { useAdminAssignTicketsMutation } from "@store/adsSlice";
import { usePublicDownloadPdfByOrderIdMutation } from "@store/apiSlice";
import ManageTicketsListTable from "@components/manage-tickets-list-table";
import downloadFile from "@utils/download-file";

export default function ManageTicketsList({
  tickets,
  order,
  onReassignTickets,
  assignTicketsMutation,
}: {
  tickets: Ticket[];
  order: Order;
  onReassignTickets: () => void;
  assignTicketsMutation: ReturnType<typeof useAdminAssignTicketsMutation>;
}) {
  const [showReassignModal, setShowReassignModal] = useState(false);
  const [submitting_reassign, setSubmittingReassign] = useState(false);
  const [assignTickets] = assignTicketsMutation;
  const [ticket_ids, setTicketIds] = useState<string[]>();
  const [downloadTickets] = usePublicDownloadPdfByOrderIdMutation();
  const downloadLinkRef = useRef<any>(null);

  const handleReassignTickets = useErrorHandler(
    async (values) => {
      setSubmittingReassign(true);
      await assignTickets({ ...values, ticket_ids }).unwrap();
      setSubmittingReassign(false);
      setShowReassignModal(false);
      onReassignTickets();
    },
    {
      successMessage: "Tickets re-assigned",
      onErrorHandler: () => setSubmittingReassign(false),
    },
  );

  const handleDownloadTickets = useErrorHandler(
    async (ticket_ids: string[]) => {
      console.log("here....", ticket_ids);
      const blob_url = await downloadTickets({
        order_id: order.id,
        ticket_ids,
      }).unwrap();
      await downloadFile(blob_url, `comedy-tickets.pdf`, downloadLinkRef);
    },
    {
      successMessage: "Tickets Downloaded",
    },
  );

  return (
    <>
      <Formik initialValues={{ ticket_ids: [] }} onSubmit={() => undefined}>
        {(props) => (
          <Form>
            <ManageTicketsListTable
              tickets={tickets}
              order={order}
              onReassignTickets={(ticket_ids: string[]) => {
                setTicketIds(ticket_ids);
                setShowReassignModal(true);
              }}
              onDownloadTickets={handleDownloadTickets}
            />
          </Form>
        )}
      </Formik>
      {showReassignModal && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Reassign Tickets</h3>
            <p className="py-4">
              Enter the name of the person who you want to re-assign to. This
              will appear on the ticket.
            </p>
            <Formik onSubmit={handleReassignTickets} initialValues={{}}>
              <Form>
                <TextInput name={"assigned_to"} />
                <div className="modal-action">
                  <SubmitCancelActions
                    submitLabel={"Reassign Tickets"}
                    onCancel={() => setShowReassignModal(false)}
                    submitting={submitting_reassign}
                  />
                </div>
              </Form>
            </Formik>
          </div>
        </dialog>
      )}
      <a ref={downloadLinkRef}></a>
    </>
  );
}
