import {useLazyGetCustomersQuery, useResetCustomerStripeMutation} from "../../../../store/apiSlice";
import {PaginationInput, usePagination} from "../../../../hooks/pagination";
import {ReactElement, useState} from "react";
import {Customer} from "@medusajs/medusa";
import ReactPaginate from "react-paginate";
import {NextPageWithLayout} from "../../../_app";
import AdminLayout from "../../../../components/layout/admin-layout";
import {useRouter} from "next/router";
import Head from "next/head";
import {useAppDispatch} from "../../../../store/store";
import {addSuccess} from "../../../../store/messages-slice";
import {ROLE_ADMIN, useAdminUser} from "../../../../hooks/admin-user";
import {OrderTabs} from "../../../../components/order-tabs";
import CustomerBasicInfo from "../../../../components/customer-basic-info";

const Page: NextPageWithLayout = () => {

    const [getCustomers] = useLazyGetCustomersQuery()
    const [customers, setCustomers] = useState<Customer[]>()
    const [resetCustomerStripe] = useResetCustomerStripeMutation()
    const router = useRouter()
    const dispatch = useAppDispatch()
    const {hasRole} = useAdminUser()

    const loadItems = async (input: PaginationInput) => {
        const data = (await getCustomers(input)).data
        setCustomers(data?.items)
        initialize(data?.count as number)
    }

    const resetCustomerStripeHandler = async (customerId: string) => {
        await resetCustomerStripe({customerId})
        dispatch(addSuccess("Stripe account reset"))

    }

    const {pageCount, initialize, handlePageChange} = usePagination({loadItems})


    return <>
        <Head>
            <title>Customers</title>
        </Head>
        <OrderTabs activeId={"customers"}/>
        {pageCount && customers && customers.length !== 0 ? <div className="overflow-x-auto">
        <table className="table w-full">
            <thead>
            <tr>
                <th>Customer</th>
                {hasRole(ROLE_ADMIN) && <th>Reset Stripe</th>}
                <th># of Orders</th>
            </tr>
            </thead>
            <tbody>
            {customers.map((item: any) => <tr key={item.id}>
                <td><CustomerBasicInfo customer={item}/></td>
                {hasRole(ROLE_ADMIN) && <td><button onClick={e => resetCustomerStripeHandler(item.id)} className="btn-link">Reset</button></td>}
                <td><button onClick={e => router.push(`/admin/analytics/customers/orders/${item.id}`)} className="btn-link">{item.orders.length}</button></td>
            </tr>)}
            </tbody>
        </table>
        <ReactPaginate
            onPageChange={handlePageChange}
            pageRangeDisplayed={5}
            pageCount={pageCount}
        />
    </div> : <div className={"mt-2"}>No customers found.</div>}</>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Customers"}>
            {page}
        </AdminLayout>
    )
}