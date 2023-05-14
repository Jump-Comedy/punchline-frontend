import {group} from "group-items";
import CustomerBasicInfo from "./customer-basic-info";
import * as React from "react";
import TableWrapper from "./tables/table-wrapper";
import TableColumn from "./tables/table-column";

export default function TicketListGrouped({items}: any) {
    return <TableWrapper  skipPadding={true}>
        <thead className="bg-gray-200">
        <tr>
            <TableColumn heading={true}># Tickets</TableColumn>
            <TableColumn heading={true}>Order</TableColumn>
            <TableColumn heading={true}>Customer</TableColumn>
        </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
        {group(items).by((item, index) => item.order.display_id).asEntries().map( (t: any) => (
            <tr key={t.items[0].order.display_id}>
                <TableColumn>{t.items.length}</TableColumn>
                <TableColumn>{t.items[0].order.display_id}</TableColumn>
                <TableColumn><CustomerBasicInfo customer={t.items[0].order.customer}/></TableColumn>
            </tr>
        ))}
        </tbody>
    </TableWrapper>
}