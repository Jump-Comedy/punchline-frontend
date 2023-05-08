import CustomerBasicInfo from "./customer-basic-info";
import * as React from "react";

export default function TicketListUngrouped({items}: any) {
    return <table className={"table table-zebra table-compact"}>
        <thead>
        <tr>
            <td>Ticket</td>
            <td>Order</td>
            <td>Customer</td>
        </tr>
        </thead>
        <tbody>
        {items.map( (t: any) => (
            <tr key={t.id}>
                <td>{t.id.substr(-4)}</td>
                <td>{t.order.display_id}</td>
                <td><CustomerBasicInfo customer={t.order.customer}/></td>
            </tr>
        ))}
        </tbody>
    </table>
}