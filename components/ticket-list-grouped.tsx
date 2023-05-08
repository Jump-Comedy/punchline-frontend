import {group} from "group-items";
import CustomerBasicInfo from "./customer-basic-info";
import * as React from "react";

export default function TicketListGrouped({items}: any) {
    return <table className={"table table-zebra table-compact"}>
        <thead>
        <tr>
            <td># Tickets</td>
            <td>Order</td>
            <td>Customer</td>
        </tr>
        </thead>
        <tbody>
        {group(items).by((item, index) => item.order.display_id).asEntries().map( (t: any) => (
            <tr key={t.items[0].order.display_id}>
                <td>{t.items.length}</td>
                <td>{t.items[0].order.display_id}</td>
                <td><CustomerBasicInfo customer={t.items[0].order.customer}/></td>
            </tr>
        ))}
        </tbody>
    </table>
}