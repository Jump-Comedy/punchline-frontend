import {useLazyGetCustomersQuery, useLazyGetProductSalesSummaryQuery} from "../../../../../store/apiSlice";
import AdminLayout from "../../../../../components/layout/admin-layout";
import {formatAmount} from "../../../../../utils/price";
import {toShowtime} from "../../../../../utils/date";
import {PaginationInput, usePagination} from "../../../../../hooks/pagination";
import {useState} from "react";
import ReactPaginate from "react-paginate";

export default function ProductSalesSummary() {

    const [getSalesSummary] = useLazyGetProductSalesSummaryQuery()
    const [records, setRecords] = useState<any[]>([])


    const loadItems = async (input: PaginationInput) => {
        const data = (await getSalesSummary(input)).data
        setRecords(data?.items!)
        initialize(data?.count as number)
    }

    const {pageCount, initialize, handlePageChange} = usePagination({loadItems})

    if (!records || records.length === 0) return <></>
    return <AdminLayout pageName={"Event Sales Summary"}><div className="overflow-x-auto">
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
            {records.map((item: any) => <tr key={item.id}>
                <td>{item.product_title}</td>
                <td>{toShowtime(item.variant_title)}</td>
                <td>{item.variants_quantity_sold}</td>
                <td>{formatAmount(item.currency_code, item.revenue)}</td>
            </tr>)}
            </tbody>
        </table>
        <ReactPaginate
            onPageChange={handlePageChange}
            pageRangeDisplayed={5}
            pageCount={pageCount}
        />
    </div></AdminLayout>
}