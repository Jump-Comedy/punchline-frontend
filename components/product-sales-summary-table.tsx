import {toShowtime} from "../utils/date";
import {formatAmount} from "../utils/price";

export default function ProductSalesSummaryTable({items}: any) {
    return <table className="table w-full">
        <thead>
        <tr>
            <th>Event</th>
            <th>Tickets Sold</th>
            <th>Sales</th>
        </tr>
        </thead>
        <tbody>
        {items.map((item: any) => <tr key={item.id}>
            <td>
                <div className={"break-all"}>{item.product_title}</div>
                <div className={"badge badge-ghost"}>{toShowtime(item.variant_title)}</div>
            </td>
            <td>{item.variants_quantity_sold}</td>
            <td>{formatAmount(item.currency_code, item.revenue)}</td>
        </tr>)}
        </tbody>
    </table>
}