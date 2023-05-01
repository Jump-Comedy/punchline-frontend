import {ReactElement, useEffect, useState} from 'react'
import {useRouter} from 'next/router'
import {Order} from "@medusajs/medusa";
import Head from "next/head";
import {NextPageWithLayout} from "../../../_app";
import StoreLayout from "../../../../components/layout/store-layout";
import {ViewOrder} from "../../../../components/view-order";
import {useLazyGetOrderQuery} from "../../../../store/apiSlice";
import {useSearchParams} from "next/navigation";


const Page: NextPageWithLayout = () => {

    const searchParams = useSearchParams()
    const orderId = searchParams.get("orderId")
    const [getOrder] = useLazyGetOrderQuery()
    const [order, setOrder] = useState<Order | undefined>();

    useEffect(() => {
        if (orderId) {
            const load = async () => {
                const result = await getOrder(orderId as string)
                setOrder(result.data)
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
        <StoreLayout pageName={"Order Details"}>
            {page}
        </StoreLayout>
    )
}