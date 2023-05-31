import CustomerBasicInfo from "./customer-basic-info";
import * as React from "react";

export default function TicketListUngrouped({items}: any) {
    return  <>
        {items.map( (t: any) => (
            <tr key={t.id}>
                <td className={"p-1 text-xs"}>{t.id.substr(-4)}</td>
                <td className={"p-1 text-xs"}>{t.order.display_id}</td>
                <td className={"p-1 text-xs"}><CustomerBasicInfo customer={t.order.customer}/></td>
            </tr>
        ))}
        </>
}