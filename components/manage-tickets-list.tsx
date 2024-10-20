import { Form, Formik } from "formik";
import React, { useRef, useState } from "react";
import { Ticket } from "@models/models";
import { Order } from "@medusajs/medusa";
import { TextInput } from "@components/forms/text-input";
import SubmitCancelActions from "@components/submit-cancel-actions";
import { useErrorHandler } from "@hooks/error-handler";
import { useAdminAssignTicketsMutation } from "@store/adsSlice";
import {
  usePublicDownloadPdfByOrderIdMutation,
  useSendCustomerTicketsMutation,
} from "@store/apiSlice";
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
  const [showSendTicketsModal, setShowSendTicketsModal] = useState(false);
  const [submitting_reassign, setSubmittingReassign] = useState(false);
  const [submitting_send_tickets, setSubmittingSendTickets] = useState(false);
  const [assignTickets] = assignTicketsMutation;
  const [ticket_ids, setTicketIds] = useState<string[]>();
  const [downloadTickets] = usePublicDownloadPdfByOrderIdMutation();
  const [sendTickets] = useSendCustomerTicketsMutation();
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
      successMessage: "Tickets sent",
      onErrorHandler: () => setSubmittingReassign(false),
    },
  );

  const handleSendTickets = useErrorHandler(
    async (values) => {
      setSubmittingSendTickets(true);
      await sendTickets({ ...values, ticket_ids, order_id: order.id }).unwrap();
      setSubmittingSendTickets(false);
      setShowSendTicketsModal(false);
      onReassignTickets();
    },
    {
      successMessage: "Tickets re-assigned",
      onErrorHandler: () => setSubmittingSendTickets(false),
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
              onSendTickets={(ticket_ids: string[]) => {
                setTicketIds(ticket_ids);
                setShowSendTicketsModal(true);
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
                <TextInput label={"Name"} name={"assigned_to"} />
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
      {showSendTicketsModal && (
        <dialog className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Send Tickets</h3>
            <p className="py-4">
              Enter the name of the person who you want to re-assign to. This
              will appear on the ticket.
            </p>
            <Formik onSubmit={handleSendTickets} initialValues={{}}>
              <Form>
                <TextInput label={"Email"} name={"email"} />
                <TextInput label={"Note (optional)"} name={"note"} />
                <div className="modal-action">
                  <SubmitCancelActions
                    submitLabel={"Reassign Tickets"}
                    onCancel={() => setShowSendTicketsModal(false)}
                    submitting={submitting_send_tickets}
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
