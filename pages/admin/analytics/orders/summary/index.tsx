import AdminLayout from "../../../../../components/layout/admin-layout";
import {toShowtime} from "../../../../../utils/date";
import {formatAmount} from "../../../../../utils/price";
import {useGetOrdersQuery} from "../../../../../store/apiSlice";

export default function OrderSummary() {
    const {
        data: paginatedList = {
            items: []
        },
    }  = useGetOrdersQuery()

    if (!paginatedList.items || paginatedList.items.length === 0) return <></>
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
            {paginatedList.items.map((item: any) => <tr>
                <td>{item.display_id}</td>
                <td>{toShowtime(item.created_at)}</td>
                <td>{item.email}</td>
                <td>{formatAmount(item.currency_code, item.total)}</td>
            </tr>)}
            </tbody>
        </table>
    </div></AdminLayout>
}