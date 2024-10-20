import { group } from "group-items";
import CustomerBasicInfo from "./customer-basic-info";
import * as React from "react";
import { OrderNote } from "@models/models";

export default function TicketListGrouped({ items }: any) {
  return (
    <>
      {group(items)
        .by((item, index) => item.order.display_id)
        .asEntries()
        .map((t: any, idx) => (
          <tr key={t.items[0].order.display_id} className={""}>
            <td
              className={`p-1 text-xs ${idx === 0 ? "border-t-2 border-black" : ""}`}
            >
              {t.items.length}
            </td>
            <td
              className={`p-1 text-xs ${idx === 0 ? "border-t-2 border-black" : ""}`}
            >
              {t.items[0].order.display_id}{" "}
              {t.items[0].order.draft_order_id && (
                <div className={"badge badge-sm"}>Free</div>
              )}
            </td>
            <td
              className={`p-1 text-xs ${idx === 0 ? "border-t-2 border-black" : ""}`}
            >
              <CustomerBasicInfo customer={t.items[0].order.customer} />
              {t.items[0].assigned_to && (
                <div>Assigned to: {t.items[0].assigned_to}</div>
              )}
              {t.items[0].order.notes.length !== 0 && (
                <div className={"font-bold"}>
                  {t.items[0].order.notes
                    .map((n: OrderNote) => n.note)
                    .join(" | ")}
                </div>
              )}{" "}
            </td>
            <td
              className={`p-1 text-xs ${idx === 0 ? "border-t-2 border-black" : ""}`}
            >
              {t.items[0].venue_orders} / {t.items[0].venue_tickets}
            </td>
            <td
              className={`p-1 text-xs ${idx === 0 ? "border-t-2 border-black" : ""}`}
            >
              {t.items[0].account_orders} / {t.items[0].account_tickets}
            </td>
          </tr>
        ))}
    </>
  );
}
