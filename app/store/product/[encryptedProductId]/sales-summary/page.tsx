"use client"
import {useGetPublicProductSalesSummaryQuery} from "../../../../../store/apiSlice";
import TableColumn from "../../../../../components/tables/table-column";
import TableWrapper from "../../../../../components/tables/table-wrapper";
import {toShowtime} from "../../../../../utils/date";
import {formatAmount} from "../../../../../utils/price";
import EmptyListState from "../../../../../components/empty-list-state";

export default function Page({params}: any) {
    const {data: items} = useGetPublicProductSalesSummaryQuery(params.encryptedProductId)
    if (!items) return <div>Loading..</div>
    return <>{items.length !== 0 ? <div>
        <TableWrapper>
            <thead className="bg-gray-50">
            <tr>
                <TableColumn>Event</TableColumn>
                <TableColumn>Orders Placed</TableColumn>
                <TableColumn>Tickets Sold</TableColumn>
                <TableColumn>Gross Sales</TableColumn>
                <TableColumn>Discounts</TableColumn>
                <TableColumn>Refunds</TableColumn>
                <TableColumn>Net Sales</TableColumn>
            </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
            {items.map((item: any) => <tr key={item.id}>
                <TableColumn><div className={"flex flex-col"}><div>{item.productTitle}</div>
                    <div className={"text-gray-500"}>{toShowtime(item.showtime)}</div>
                    {item.variantTitle && <div className={"text-gray-500"}>{item.variantTitle}</div>}
                </div></TableColumn>
                <TableColumn>{item.numOrders}</TableColumn>
                <TableColumn>{item.quantity}</TableColumn>
                <TableColumn>{formatAmount(item.currency, item.amount)}</TableColumn>
                <TableColumn>{formatAmount(item.currency, item.discounts)}</TableColumn>
                <TableColumn>{formatAmount(item.currency, item.refunds)}</TableColumn>
                <TableColumn>{formatAmount(item.currency, item.net - item.refunds)}</TableColumn>
            </tr>)}
            </tbody>
        </TableWrapper>
    </div> : <EmptyListState list={items} message={"There are no orders yet. As soon as one comes in, you'll see information here."}/>}</>
}