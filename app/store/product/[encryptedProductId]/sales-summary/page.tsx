"use client"
import {useGetPublicProductSalesSummaryQuery} from "../../../../../store/apiSlice";
import TableColumn from "../../../../../components/tables/table-column";
import TableWrapper from "../../../../../components/tables/table-wrapper";
import {toShowtime} from "../../../../../utils/date";
import {formatAmount} from "../../../../../utils/price";

export default function Page({params}: any) {
    const {data: items} = useGetPublicProductSalesSummaryQuery(params.encryptedProductId)
    if (!items) return <div>Loading..</div>
    return <div>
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
                <TableColumn><div className={"flex flex-col"}><div>{item.productTitle}</div> <div className={"text-gray-500"}>{toShowtime(item.showtime)}</div></div></TableColumn>
                <TableColumn>{item.numOrders}</TableColumn>
                <TableColumn>{item.quantity}</TableColumn>
                <TableColumn>{formatAmount(item.currency, item.amount)}</TableColumn>
                <TableColumn>{formatAmount(item.currency, item.discounts)}</TableColumn>
                <TableColumn>{formatAmount(item.currency, item.refunds)}</TableColumn>
                <TableColumn>{formatAmount(item.currency, item.net - item.refunds)}</TableColumn>
            </tr>)}
            </tbody>
        </TableWrapper>
    </div>
}