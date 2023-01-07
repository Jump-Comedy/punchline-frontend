import AdminLayout from "../../../../../components/layout/admin-layout";
import {toShowtime} from "../../../../../utils/date";
import {formatAmount} from "../../../../../utils/price";
import {useGetOrdersQuery} from "../../../../../store/apiSlice";

export default function OrderSummary() {
    const {
        data: records = {
            orders: [],
            limit: 0,
            offset: 0,
            count: 0
        },
    }  = useGetOrdersQuery()

    if (!records || !records.orders || records.orders.length === 0) return <></>
    return <AdminLayout><div className="overflow-x-auto">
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
            {records.orders.map((item: any) => <tr>
                <td>{item.display_id}</td>
                <td>{toShowtime(item.created_at)}</td>
                <td>{item.email}</td>
                <td>{formatAmount(item.currency_code, item.total)}</td>
            </tr>)}
            </tbody>
        </table>
    </div></AdminLayout>
}