import {ReactElement, useEffect, useState} from 'react'
import {useRouter} from 'next/router'
import {useLazyGetOrderQuery} from "../../../../store/apiSlice";
import {Order} from "@medusajs/medusa";
import AdminLayout from "../../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../../_app";
import Head from "next/head";
import {ViewOrder} from "../../../../components/view-order";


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