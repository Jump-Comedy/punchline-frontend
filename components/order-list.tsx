import {formatAmount, formatRegionAmount} from "../utils/price";
import {Order} from "@medusajs/medusa";
import {formatDate} from "../utils/date";
import {useRouter} from "next/router";

type OrderListProps = {
    orders: Partial<Order>[] | undefined
}

export default function OrderList({orders}: OrderListProps) {
    const router = useRouter()
    if (!orders || orders.length === 0) {
        return <p>No orders found.</p>
    }
    return <>{orders && orders?.length !== 0 && <div className="overflow-x-auto">
        <table className="table table-compact w-full">
            <thead>
            <tr>
                <th>Order</th>
                <th>Date Added</th>
                <th>Total</th>
                <th>Customer</th>
            </tr>
            </thead>
            <tbody>
            {orders.map((item: any) => <tr key={item.id}>
                <td><button onClick={e => router.push(`/admin/analytics/orders/${item.id}`)} className="btn btn-link">{item.display_id}</button></td>
                <td>{formatDate(item.created_at)}</td>
                <td>{formatAmount(item.currency_code, item.total)}</td>
                <td><button onClick={e => router.push(`/admin/analytics/customers/orders/${item.customer.id}`)} className="btn btn-link">{item.customer.email}</button></td>
            </tr>)}
            </tbody>
        </table>
    </div>}</>
}