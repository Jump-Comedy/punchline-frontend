import {ReactElement, useEffect, useState} from 'react'
import {useRouter} from 'next/router'
import {Order} from "@medusajs/medusa";
import {useLazyGetOrdersByCustomerIdQuery} from "../../../../../store/apiSlice";
import OrderList from "../../../../../components/order-list";
import AdminLayout2 from "../../../../../components/layout/admin-layout2";
import {NextPageWithLayout} from "../../../../_app";


const Page: NextPageWithLayout = () => {
    const router = useRouter()
    const {customerId} = router.query
    const [getOrdersByCustomerId] = useLazyGetOrdersByCustomerIdQuery()
    const [orders, setOrders] = useState<Order[]>();

    useEffect(() => {
        if (customerId) {
            const load = async () => {
                const result = await getOrdersByCustomerId(customerId as string)
                setOrders(result.data?.items)
            }
            load()
        }
    }, [customerId, getOrdersByCustomerId])
    if (!orders || orders.length === 0) return <></>;
    return <OrderList orders={orders}/>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout2 pageName={"Customer Orders"}>
            {page}
        </AdminLayout2>
    )
}