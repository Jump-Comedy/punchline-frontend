import TableWrapper from "@components/tables/table-wrapper";
import TableColumn from "@components/tables/table-column";
import { CheckboxInput } from "@components/forms/checkbox-input";
import { formatDate } from "@jumpcomedy/utils";
import CustomerBasicInfo from "@components/customer-basic-info";
import React from "react";
import { Ticket } from "@models/models";
import { useFormikContext } from "formik";
import { Order } from "@medusajs/medusa";

export default function ManageTicketsListTable({
  tickets,
  order,
  onReassignTickets,
  onDownloadTickets,
  onSendTickets,
}: {
  tickets: Ticket[];
  order: Order;
  onReassignTickets: (ticket_ids: string[]) => void;
  onDownloadTickets: (ticket_ids: string[]) => Promise<void>;
  onSendTickets: (ticket_ids: string[]) => void;
}) {
  const props = useFormikContext<any>();
  if (!props) return <></>;
  return (
    <>
      <div className={"flex gap-x-2 mb-2"}>
        <button
          type={"button"}
          onClick={() => {
            onReassignTickets(props.values.ticket_ids);
          }}
          className={`btn btn-secondary btn-sm ${props.values.ticket_ids.length === 0 ? "disabled" : ""}`}
          disabled={props.values.ticket_ids.length === 0}
        >
          Reassign Tickets
        </button>
        <button
          type={"button"}
          onClick={() => {
            onSendTickets(props.values.ticket_ids);
          }}
          className={`btn btn-secondary btn-sm ${props.values.ticket_ids.length === 0 ? "disabled" : ""}`}
          disabled={props.values.ticket_ids.length === 0}
        >
          Send Tickets
        </button>
        <button
          type={"button"}
          onClick={() => {
            onDownloadTickets(props.values.ticket_ids);
          }}
          className={`btn btn-secondary btn-sm ${props.values.ticket_ids.length === 0 ? "disabled" : ""}`}
          disabled={props.values.ticket_ids.length === 0}
        >
          Download Tickets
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
    </>
  );
}
