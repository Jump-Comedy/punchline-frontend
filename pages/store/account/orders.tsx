import {useEffect, useState} from 'react'
import {Order} from "@medusajs/medusa";
import {useLazyGetOrdersByCustomerIdQuery} from "../../../store/apiSlice";
import StoreLayout from "../../../components/layout/store-layout";
import OrderList from "../../../components/order-list";
import {useStoreUser} from "../../../hooks/store-user";

export default function CustomerOrders() {
    const {customer} = useStoreUser()
    const [getOrdersByCustomerId] = useLazyGetOrdersByCustomerIdQuery()
    const [orders, setOrders] = useState<Partial<Order>[]>();

    useEffect(() => {
        if (customer) {
            const load = async () => {
                const result = await getOrdersByCustomerId(customer.id)
                setOrders(result.data?.items)
            }
            load()
        }
    }, [customer, getOrdersByCustomerId])
    return <StoreLayout>
        <div className="max-w-2xl mx-auto py-16 px-4 sm:py-24 sm:px-6 lg:max-w-7xl lg:px-8 lg:grid lg:grid-cols-2 lg:gap-x-8">
            <OrderList orders={orders}/>
        </div></StoreLayout>
}