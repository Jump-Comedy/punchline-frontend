import CustomerBasicInfo from "./customer-basic-info";
import * as React from "react";
import TableColumn from "./tables/table-column";
import TableWrapper from "./tables/table-wrapper";

export default function TicketListUngrouped({items}: any) {
    return <TableWrapper skipPadding={true}>
        <thead className="bg-gray-200">
        <tr>
            <TableColumn heading={true}>Ticket</TableColumn>
            <TableColumn heading={true}>Order</TableColumn>
            <TableColumn heading={true}>Customer</TableColumn>
        </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
        {items.map( (t: any) => (
            <tr key={t.id}>
                <TableColumn>{t.id.substr(-4)}</TableColumn>
                <TableColumn>{t.order.display_id}</TableColumn>
                <TableColumn><CustomerBasicInfo customer={t.order.customer}/></TableColumn>
            </tr>
        ))}
        </tbody>
    </TableWrapper>
}