import CustomerBasicInfo from "./customer-basic-info";
import * as React from "react";
import { OrderNote } from "@models/models";

export default function TicketListUngrouped({ items }: any) {
  return (
    <>
      {items.map((t: any, idx: number) => (
        <tr key={t.id}>
          <td
            className={`p-1 text-xs ${idx === 0 ? "border-t-2 border-black" : ""}`}
          >
            {t.seatAllocation ? `${t.seatAllocation.seatNumber} - ` : ""}
            {t.id.slice(-4)}
          </td>
          <td
            className={`p-1 text-xs ${idx === 0 ? "border-t-2 border-black" : ""}`}
          >
            {t.order.display_id}{" "}
            {t.order.draft_order_id && (
              <div className={"badge badge-sm"}>Free</div>
            )}
          </td>
          <td
            className={`p-1 text-xs ${idx === 0 ? "border-t-2 border-black" : ""}`}
          >
            <CustomerBasicInfo customer={t.order.customer} />
            {t.assigned_to && <div>Assigned to: {t.assigned_to}</div>}
            {t.order.notes.length !== 0 && (
              <div className={"font-bold"}>
                {t.order.notes.map((n: OrderNote) => n.note).join(" | ")}
              </div>
            )}{" "}
          </td>
          <td
            className={`p-1 text-xs ${idx === 0 ? "border-t-2 border-black" : ""}`}
          >
            {t.venue_orders} / {t.venue_tickets}
          </td>
          <td
            className={`p-1 text-xs ${idx === 0 ? "border-t-2 border-black" : ""}`}
          >
            {t.account_orders} / {t.account_tickets}
          </td>
        </tr>
      ))}
    </>
  );
}
