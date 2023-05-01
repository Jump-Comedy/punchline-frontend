import {ReactElement, useEffect, useState} from 'react'
import {useLazyGetOrderQuery} from "../../../../store/apiSlice";
import {Order} from "@medusajs/medusa";
import AdminLayout from "../../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../../_app";
import Head from "next/head";
import {ViewOrder} from "../../../../components/view-order";
import Link from 'next/link';
import {isOrder} from "../../../../guards/isOrder";
import {useSearchParams} from "next/navigation";


const Page: NextPageWithLayout = () => {

    const searchParams = useSearchParams()
    const orderId = searchParams.get("orderId")
    const [getOrder] = useLazyGetOrderQuery()
    const [order, setOrder] = useState<Order | undefined>();
    const [isRefundable, setIsRefundable] = useState(false)

    useEffect(() => {
        if (orderId) {
            const load = async () => {
                const orderByCardIdResult = await getOrder(orderId as string)
                if (isOrder(orderByCardIdResult.data)) {
                    setOrder(orderByCardIdResult.data)
                    setIsRefundable(
                        !orderByCardIdResult.data.items.some(i => i.fulfilled_quantity === null)
                    )
                }
            }
            load()
        }
    }, [orderId, getOrder])
    if (order === undefined) return <></>;
    return <>
        <Head>
            <title>Order #{order.id}</title>
        </Head>
        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/analytics/orders"}>Orders</Link></li>
                <li>Order #{order.display_id} Details</li>
            </ul>
        </div>
        {isRefundable && <Link className={"mb-10 mt-10 btn btn-accent"} href={`/admin/analytics/orders/refund/${order.id}`}>Start Refund</Link>}
        <ViewOrder order={order}/>
    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Order Details"}>
            {page}
        </AdminLayout>
    )
}