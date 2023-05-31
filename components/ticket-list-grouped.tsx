import {group} from "group-items";
import CustomerBasicInfo from "./customer-basic-info";
import * as React from "react";

export default function TicketListGrouped({items}: any) {
    return  <>
        {group(items).by((item, index) => item.order.display_id).asEntries().map( (t: any) => (
            <tr key={t.items[0].order.display_id}>
                <td className={"p-1 text-xs"}>{t.items.length}</td>
                <td className={"p-1 text-xs"}>{t.items[0].order.display_id}</td>
                <td className={"p-1 text-xs"}><CustomerBasicInfo customer={t.items[0].order.customer}/></td>
            </tr>
        ))}
        </>
}