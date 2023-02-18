import {useLazyGetCustomersQuery} from "../../../../store/apiSlice";
import Link from "next/link";
import {PaginationInput, usePagination} from "../../../../hooks/pagination";
import {ReactElement, useState} from "react";
import {Customer} from "@medusajs/medusa";
import ReactPaginate from "react-paginate";
import {NextPageWithLayout} from "../../../_app";
import AdminLayout from "../../../../components/layout/admin-layout";
import {useRouter} from "next/router";
import Head from "next/head";

const Page: NextPageWithLayout = () => {

    const [getCustomers] = useLazyGetCustomersQuery()
    const [customers, setCustomers] = useState<Customer[]>()
    const router = useRouter()

    const loadItems = async (input: PaginationInput) => {
        const data = (await getCustomers(input)).data
        setCustomers(data?.items)
        initialize(data?.count as number)
    }

    const {pageCount, initialize, handlePageChange} = usePagination({loadItems})


    if (!pageCount || !customers || customers.length === 0) return <></>
    return <>
        <Head>
            <title>Customer List</title>
        </Head>
        <div className="overflow-x-auto">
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
                <td><button onClick={e => router.push(`/admin/analytics/customers/orders/${item.id}`)} className="btn btn-link">{item.orders.length}</button></td>
            </tr>)}
            </tbody>
        </table>
        <ReactPaginate
            onPageChange={handlePageChange}
            pageRangeDisplayed={5}
            pageCount={pageCount}
        />
    </div></>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Customer List"}>
            {page}
        </AdminLayout>
    )
}