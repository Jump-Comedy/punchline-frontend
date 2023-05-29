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
                <TableColumn>Total Sales <br/>(excl. discounts, refunds, tax)</TableColumn>
                <TableColumn>Discounts</TableColumn>
                <TableColumn>Refunds <br/>(incl. tax refunded)</TableColumn>
                <TableColumn>Net Sales <br/>(excl. refunds)</TableColumn>
                <TableColumn>Tax Collected</TableColumn>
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
                <TableColumn>{formatAmount(item.currency, item.net)}</TableColumn>
                <TableColumn>{formatAmount(item.currency, item.tax)}</TableColumn>
            </tr>)}
            </tbody>
        </TableWrapper>
    </div>
}