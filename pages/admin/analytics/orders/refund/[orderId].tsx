import {ReactElement, useEffect, useState} from 'react'
import {useRouter} from 'next/router'
import {
    useLazyGetOrderQuery,
    useRefundOrderItemsMutation,
    useReturnOrderItemsMutation
} from "../../../../../store/apiSlice";
import {LineItem, Order} from "@medusajs/medusa";
import AdminLayout from "../../../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../../../_app";
import Head from "next/head";
import {addError, addSuccess} from "../../../../../store/messages-slice";
import {useAppDispatch} from "../../../../../store/store";
import Link from "next/link";
import {formatAmount} from "../../../../../utils/price";
import {isOrder} from "../../../../../guards/isOrder";
import {Message} from "../../../../../components/message";

type RefundItem = {
    item: LineItem
    quantityToRefund: number
}

const Page: NextPageWithLayout = () => {

    const router = useRouter()
    const {orderId} = router.query
    const [getOrder] = useLazyGetOrderQuery()
    const [order, setOrder] = useState<Order | undefined>();
    const [refundOrderItems] = useRefundOrderItemsMutation()
    const [returnOrderItems] = useReturnOrderItemsMutation()
    const [refundAmount, setRefundAmount] = useState(0)
    const [refundItems, setRefundItems] = useState<RefundItem[]>([])
    const [isRefundAllowed, setIsRefundAllowed] = useState(true)
    const [issuingRefundIndicator, setIssuingRefundIndicator] = useState(false)
    const dispatch = useAppDispatch()

    const unitTax = (item: LineItem, order: Order) => {
        return ((item.unit_price/(order.subtotal + order?.shipping_total)) * (order.tax_total !== null ? order.tax_total : 0))
    }

    const refund = async () => {
        setIssuingRefundIndicator(true)
        const claimItems = refundItems.map(ri => { return {
            quantity: ri.quantityToRefund,
            item_id: ri.item.id,
            reason: 'other'
        }} )
        const returnItems = refundItems.map(ri => { return {
            quantity: ri.quantityToRefund,
            item_id: ri.item.id,
        }} )
        try {
            await refundOrderItems({orderId, claimItems, refundAmount}).unwrap()
            await returnOrderItems({orderId, returnItems}).unwrap()
            setIssuingRefundIndicator(false)
            router.push(`/admin/analytics/orders/${order?.id}`).then(() => {
                dispatch(addSuccess("Refund successfully processed."))
            })
        } catch (e: any) {
            setIssuingRefundIndicator(false)
            dispatch(addError(e.data.error))
            window.scrollTo(0, 0)
        }
    }

    const updateRefundAmount = (itemId: string, quantity: number) => {
        setRefundItems((items) => {
            const newItems = structuredClone(items)
            newItems[items.findIndex(i => i.item.id === itemId)].quantityToRefund = quantity
            return newItems
        })
    }

    useEffect(() => {
        const totals = refundItems.map(ri => Math.min(ri.item.refundable ? ri.item.refundable : 0, ri.item.unit_price * ri.quantityToRefund + unitTax(ri.item, order as Order) * ri.quantityToRefund))
        const sum = totals.reduce((partialSum, a) => partialSum + a, 0);
        setRefundAmount(sum)
    }, [refundItems, order])

    useEffect(() => {
        if (orderId) {
            const load = async () => {
                const orderByCardIdResult = await getOrder(orderId as string)
                if (isOrder(orderByCardIdResult.data)) {
                    setOrder(orderByCardIdResult.data)
                    setRefundItems( orderByCardIdResult.data.items.map(item => { return {item, quantityToRefund: 0} } ))
                }
            }
            load()
        }
    }, [orderId, getOrder])

    useEffect(() => {
        if (!order) return
        const isMultiProductOrder = [...new Set(order.items.map(i => i.variant.product_id))].length !== 1
        setIsRefundAllowed(!isMultiProductOrder)
    }, [order])
    if (order === undefined) return <></>;
    return <>
        <Head>
            <title>Refund Order #{order.id}</title>
        </Head>
        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/analytics/orders"}>Orders</Link></li>
                <li><Link href={`/admin/analytics/orders/${order.id}`}>Order #{order.display_id} Details</Link></li>
                <li>Refund</li>
            </ul>
        </div>
        <div className="overflow-x-auto w-full">
            <table className="table w-full">
                {/* head */}
                <thead>
                <tr>
                    <th>Item</th>
                    <th>Price/Item</th>
                    <th>Tax/Item</th>
                    <th>Refundable</th>
                    <th>Quantity</th>
                </tr>
                </thead>
                <tbody>

                {order.items.map(item => (
                    <tr key={item.id}>
                        <td> {item.title} / {item.variant.title} </td>
                        <td> {formatAmount(order?.currency_code, item.unit_price)}</td>
                        <td> {formatAmount(order?.currency_code, unitTax(item, order))} </td>
                        <td>{ (item.refundable !== undefined && item.refundable !== null) ? formatAmount(order?.currency_code, item.refundable) : <>Not Refundable</>}</td>
                        <td>
                            <select onChange={e => updateRefundAmount(item.id, parseInt(e.target.value))}>
                                {Array.from(Array(item.fulfilled_quantity - (item.returned_quantity ? item.returned_quantity : 0) + 1), (e, i) =>
                                    <option key={i} value={i}>{i}</option>
                                )}
                            </select>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
        {isRefundAllowed && refundAmount !== 0 && <button onClick={e => refund()} className={`btn btn-primary ${issuingRefundIndicator ? 'btn-disabled' : ''}`}>{issuingRefundIndicator ? 'Issuing Refund...' : `Refund ${formatAmount(order?.currency_code, refundAmount)}`} </button>}
        {!isRefundAllowed && <Message message={"Refunds are not supported for multi-event purchases at this time"} type={"error"}/>}

    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Order Refund"}>
            {page}
        </AdminLayout>
    )
}