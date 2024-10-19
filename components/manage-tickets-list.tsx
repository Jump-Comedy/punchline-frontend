import { Form, Formik } from "formik";
import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import { CheckboxInput } from "@components/forms/checkbox-input";
import { formatDate } from "@jumpcomedy/utils";
import CustomerBasicInfo from "@components/customer-basic-info";
import React, { useState } from "react";
import { Ticket } from "@models/models";
import { Order } from "@medusajs/medusa";
import { TextInput } from "@components/forms/text-input";
import SubmitCancelActions from "@components/submit-cancel-actions";
import { useErrorHandler } from "@hooks/error-handler";
import { useAdminAssignTicketsMutation } from "@store/adsSlice";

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

  return (
    <>
      <Formik initialValues={{ ticket_ids: [] }} onSubmit={() => undefined}>
        {(props) => (
          <Form>
            <div className={"flex gap-x-2 mb-2"}>
              <button
                type={"button"}
                onClick={() => {
                  setTicketIds(props.values.ticket_ids);
                  setShowReassignModal(true);
                }}
                className={`btn btn-secondary btn-sm ${props.values.ticket_ids.length === 0 ? "disabled" : ""}`}
                disabled={props.values.ticket_ids.length === 0}
              >
                Reassign Tickets
              </button>
              <button
                className={`btn btn-secondary btn-sm ${props.values.ticket_ids.length === 0 ? "disabled" : ""}`}
                disabled={props.values.ticket_ids.length === 0}
              >
                Email Tickets
              </button>
            </div>
            <TableWrapper>
              <thead className="bg-gray-50">
                <TableColumn heading={true}>Select</TableColumn>
                <TableColumn heading={true}>Event</TableColumn>
                <TableColumn heading={true}>Assigned To</TableColumn>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {tickets.map((t) => (
                  <tr key={t.id}>
                    <TableColumn>
                      <CheckboxInput
                        name={"ticket_ids"}
                        value={t.id}
                        label={t.id.slice(-4)}
                      />
                    </TableColumn>
                    <TableColumn>
                      {t.productVariant.product.title}
                      <div className={"text-gray-500 text-xs"}>
                        {formatDate(t.productVariant.startsAt)}
                      </div>
                    </TableColumn>
                    <TableColumn>
                      {t.assigned_to ? (
                        t.assigned_to
                      ) : (
                        <CustomerBasicInfo customer={order.customer} />
                      )}
                    </TableColumn>
                  </tr>
                ))}
              </tbody>
            </TableWrapper>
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
    </>
  );
}
