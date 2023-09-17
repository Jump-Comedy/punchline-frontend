import TableWrapper from "./tables/table-wrapper";
import TableColumn from "./tables/table-column";
import {toShowtime} from "../utils/date";
import {formatAmount} from "../utils/price";
import EmptyListState from "./empty-list-state";

export default function SalesSummary({items}: any) {
    return <>{items.length !== 0 ? <div>
        <TableWrapper>
            <thead className="bg-gray-50">
            <tr>
                <TableColumn>Event</TableColumn>
                <TableColumn>Orders Placed</TableColumn>
                <TableColumn>Tickets Sold</TableColumn>
                <TableColumn>Free Orders</TableColumn>
                <TableColumn>Free Tickets</TableColumn>
                <TableColumn>Gross Sales</TableColumn>
                <TableColumn>Discounts</TableColumn>
                <TableColumn>Gift Cards</TableColumn>
                <TableColumn>Refunds</TableColumn>
                <TableColumn>Net Sales</TableColumn>
                <TableColumn>Tax Collected</TableColumn>
                <TableColumn>Payable</TableColumn>
            </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
            {items.map((item: any) => <tr key={item.id}>
                <TableColumn><div className={"flex flex-col"}><div>{item.productTitle}</div>
                    <div className={"text-gray-500"}>{toShowtime(item.showtime)}</div>
                    {item.variantTitle && item.variantTitle !== toShowtime(item.showtime) && <div className={"text-gray-500"}>{item.variantTitle}</div>}
                </div></TableColumn>
                <TableColumn>{item.numOrders}</TableColumn>
                <TableColumn>{item.quantity}</TableColumn>
                <TableColumn>{item.numDraftOrders}</TableColumn>
                <TableColumn>{item.quantityInDraftOrders}</TableColumn>
                <TableColumn>{formatAmount(item.currency, item.amount)}</TableColumn>
                <TableColumn>{formatAmount(item.currency, item.discounts)}</TableColumn>
                <TableColumn>{formatAmount(item.currency, item.giftCardTotal)}</TableColumn>
                <TableColumn>{formatAmount(item.currency, item.refunds)}</TableColumn>
                <TableColumn>{formatAmount(item.currency, item.net - item.refunds)}</TableColumn>
                <TableColumn>{formatAmount(item.currency, item.tax)}</TableColumn>
                <TableColumn>{formatAmount(item.currency, item.payable)}</TableColumn>
            </tr>)}
            </tbody>
        </TableWrapper>
    </div> : <EmptyListState list={items} message={"There are no orders yet. As soon as one comes in, you'll see information here."}/>}</>
}