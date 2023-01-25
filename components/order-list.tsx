import {formatAmount, formatRegionAmount} from "../utils/price";
import {Order} from "@medusajs/medusa";
import Link from "next/link";
import {toShowtime} from "../utils/date";

type OrderListProps = {
    orders: Partial<Order>[] | undefined
}

export default function OrderList({orders}: OrderListProps) {
    if (!orders || orders.length === 0) {
        return <p>No orders found.</p>
    }
    return <>{orders && orders?.length !== 0 && <div className="overflow-x-auto">
        <table className="table w-full">
            <thead>
            <tr>
                <th>Order</th>
                <th>Date Added</th>
                <th>Customer</th>
                <th>Total</th>
            </tr>
            </thead>
            <tbody>
            {orders.map((item: any) => <tr key={item.id}>
                <td><Link href={`/admin/analytics/orders/${item.id}`}>{item.display_id}</Link></td>
                <td>{toShowtime(item.created_at)}</td>
                <td>{item.email}</td>
                <td>{formatAmount(item.currency_code, item.total)}</td>
            </tr>)}
            </tbody>
        </table>
    </div>}</>
}