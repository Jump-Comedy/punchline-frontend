import CustomerBasicInfo from "./customer-basic-info";
import * as React from "react";

export default function TicketListUngrouped({items}: any) {
    return  <>
        {items.map( (t: any, idx: number) => (
            <tr key={t.id}>
                <td className={`p-1 text-xs ${idx === 0 ? 'border-t-2 border-black' : ''}`}>abc {t.id.substr(-4)}</td>
                <td className={`p-1 text-xs ${idx === 0 ? 'border-t-2 border-black' : ''}`}>{t.order.display_id}</td>
                <td className={`p-1 text-xs ${idx === 0 ? 'border-t-2 border-black' : ''}`}><CustomerBasicInfo customer={t.order.customer}/></td>
            </tr>
        ))}
        </>
}