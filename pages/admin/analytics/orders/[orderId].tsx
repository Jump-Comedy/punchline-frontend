import {ReactElement, useEffect, useState} from 'react'
import {useRouter} from 'next/router'
import {useLazyGetOrderQuery} from "../../../../store/apiSlice";
import {Order} from "@medusajs/medusa";
import OrderTotals from "../../../../components/order-totals";
import OrderItems from "../../../../components/order-items";
import AdminLayout from "../../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../../_app";
import Head from "next/head";


const Page: NextPageWithLayout = () => {

    const router = useRouter()
    const {orderId} = router.query
    const [getOrder] = useLazyGetOrderQuery()
    const [order, setOrder] = useState<Order | undefined>();

    useEffect(() => {
        if (orderId) {
            const load = async () => {
                const orderByCardIdResult = await getOrder(orderId as string)
                setOrder(orderByCardIdResult.data)
            }
            load()
        }
    }, [orderId, getOrder])
    if (order === undefined) return <></>;
    return <>
        <Head>
            <title>Order #{order.id}</title>
        </Head>

        <main className="bg-white px-4 pt-16 pb-24 sm:px-6 sm:pt-24 lg:px-8 lg:py-32">
                <div className="max-w-3xl mx-auto">

                    <div className="overflow-x-auto">
                        <table className="table table-zebra w-full">
                            <tr>
                                <th>
                                    Order Number
                                </th>
                                <th>
                                    {order.display_id}
                                </th>
                            </tr>
                            <tr>
                                <th>
                                    Customer
                                </th>
                                <td>
                                    {order.email}
                                </td>
                            </tr>
                        </table>
                    </div>
                    <section aria-labelledby="order-heading" className="mt-10 border-t border-gray-200">
                        <h3 className="sr-only">Items</h3>
                        <OrderItems order={order}/>
                        <div className="sm:ml-40 sm:pl-6">
                            <h3 className="sr-only">Summary</h3>
                            <OrderTotals order={order}/>
                        </div>
                    </section>
                </div>
            </main></>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Order Details"}>
            {page}
        </AdminLayout>
    )
}