import {useGetProductSalesSummaryQuery} from "../../../../../../store/apiSlice";
import AdminLayout from "../../../../../../components/layout/admin-layout";
import {formatAmount} from "../../../../../../utils/price";
import {toShowtime} from "../../../../../../utils/date";

export default function ProductSalesSummary() {
    const {
        data: records = [],
    }  = useGetProductSalesSummaryQuery()

    if (!records || records.length === 0) return <></>
    return <AdminLayout><div className="overflow-x-auto">
        <table className="table w-full">
            <thead>
            <tr>
                <th>Product</th>
                <th>Showtime</th>
                <th>Tickets Sold</th>
                <th>Sales</th>
            </tr>
            </thead>
            <tbody>
            {records.map((item: any) => <tr>
                <td>{item.product_title}</td>
                <td>{toShowtime(item.variant_title)}</td>
                <td>{item.variants_quantity_sold}</td>
                <td>{formatAmount(item.currency_code, item.revenue)}</td>
            </tr>)}
            </tbody>
        </table>
    </div></AdminLayout>
}