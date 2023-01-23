import {useLazyGetCustomersQuery} from "../../../../store/apiSlice";
import AdminLayout from "../../../../components/layout/admin-layout";
import Link from "next/link";
import {PaginationInput, usePagination} from "../../../../hooks/pagination";
import {useState} from "react";
import {Customer} from "@medusajs/medusa";
import ReactPaginate from "react-paginate";

export default function CustomerList() {

    const [getCustomers] = useLazyGetCustomersQuery()
    const [customers, setCustomers] = useState<Customer[]>()

    const loadItems = async (input: PaginationInput) => {
        const data = (await getCustomers(input)).data
        setCustomers(data?.items)
        initialize(data?.count as number)
    }

    const {pageCount, initialize, handlePageChange} = usePagination({loadItems})


    if (!pageCount || !customers || customers.length === 0) return <></>
    return <AdminLayout pageName={"Customer List"}><div className="overflow-x-auto">
        <table className="table w-full">
            <thead>
            <tr>
                <th>Email</th>
                <th># of Orders</th>
            </tr>
            </thead>
            <tbody>
            {customers.map((item: any) => <tr key={item.id}>
                <td>{item.email}</td>
                <td><Link href={`/admin/analytics/customers/orders/${item.id}`}>{item.orders.length}</Link></td>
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