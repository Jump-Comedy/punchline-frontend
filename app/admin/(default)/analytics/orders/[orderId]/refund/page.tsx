"use client"
import React, {useEffect, useState} from 'react'
import {useLazyGetOrderDetailQuery} from "../../../../../../../store/apiSlice";
import {LineItem, Order} from "@medusajs/medusa";
import {addError, addSuccess} from "../../../../../../../store/messages-slice";
import {useAppDispatch} from "../../../../../../../store/store";
import Link from "next/link";
import {formatAmount} from "../../../../../../../utils/price";
import {Form, Formik, FormikProps} from "formik";
import {SelectInput} from "../../../../../../../components/forms/select-input";
import {PageNameNew} from "../../../../../../../components/page-name-new";
import {useMedusa} from "../../../../../../../hooks/medusa";
import {ItemServiceFeeInfo} from "../../../../../../../models/models";
import {toShowtime} from "../../../../../../../utils/date";

type RefundValues = {
    refundQuantity: number
    refundServiceFee: boolean
    itemId: string
    refundAmount: number
    serviceFeeRefundAmount: number
}

const itemTax = (item: LineItem) => {
    return item.tax_total ? item.tax_total / item.quantity : 0
}

function getServiceFeePerItem(itemId: string, info: ItemServiceFeeInfo[]) {
    const serviceFeeInfo = info.find(i => i.itemId === itemId)
    if (serviceFeeInfo) {
        return serviceFeeInfo.amount
    }
    return 0
}

const unitTax = (item: LineItem, order: Order) => {
    const serviceFeeInfo = order.metadata.serviceFeeInfo as ItemServiceFeeInfo[]
    if (serviceFeeInfo) {
        const serviceFeeItem = serviceFeeInfo.find(sfi => sfi.itemId === item.id)
        if (serviceFeeItem && item.tax_total) {
            return item.unit_price * serviceFeeItem.taxRate
        } else {
            return 0
        }
    }
    // old way before stuff was stored in metadata
    return ((item.unit_price / (order.subtotal + order?.shipping_total)) * (order.tax_total !== null ? order.tax_total : 0))
}

const serviceFeeIncludingTaxPerItem = (itemId: string, order: Order) => {
    const serviceFeeInfo = order.metadata.serviceFeeInfo as ItemServiceFeeInfo[]
    if (serviceFeeInfo) {
        const serviceFeeItem = serviceFeeInfo.find(sfi => sfi.itemId === itemId)
        if (serviceFeeItem) {
            return serviceFeeItem.amount * (1 + serviceFeeItem.taxRate)
        }
    }
    throw new Error("Could not get service fee info")
}

function updateRefundAmount(props: FormikProps<RefundValues>, item: LineItem, order: Order) {
    const itemRefundableIncludingTax = (item.unit_price * props.values.refundQuantity) + (unitTax(item, order) * props.values.refundQuantity)
    const serviceFeeIncludingTax = props.values.refundServiceFee ? (serviceFeeIncludingTaxPerItem(item.id, order) * props.values.refundQuantity) : 0
    props.setFieldValue("serviceFeeRefundAmount", serviceFeeIncludingTax)
    const refundAmount = Math.ceil(Math.min(order.refundable_amount, itemRefundableIncludingTax + serviceFeeIncludingTax));
    props.setFieldValue("refundAmount", refundAmount)

}

export default function Page({params}: any) {
    const [getOrder] = useLazyGetOrderDetailQuery()
    const [order, setOrder] = useState<Order | undefined>();
    const [issuingRefundIndicator, setIssuingRefundIndicator] = useState("")
    const dispatch = useAppDispatch()
    const {medusa} = useMedusa()

    const refund = async (values: RefundValues) => {
        if (!order) return
        setIssuingRefundIndicator(values.itemId)
        const claimItems = [{
            quantity: values.refundQuantity,
            item_id: values.itemId,
            reason: "other"
        }]
        const returnItems = [{
            quantity: values.refundQuantity,
            item_id: values.itemId,
        }]
        try {
            await medusa.admin.orders.requestReturn(order.id, {
                receive_now: true,
                no_notification: true,
                items: returnItems,
            })
            // @ts-ignore
            await medusa.admin.orders.createClaim(order.id, { claim_items: claimItems,
                type: "refund",
                no_notification: false,
                refund_amount: values.refundAmount,
                metadata: {
                    serviceFeeRefunded: values.serviceFeeRefundAmount
                }

            })
            setIssuingRefundIndicator("")
            dispatch(addSuccess("Refund successfully processed."))
        } catch (e: any) {
            setIssuingRefundIndicator("")
            dispatch(addError(e.data.error))
            window.scrollTo(0, 0)
        }
    }

    useEffect(() => {
        medusa.admin.orders.retrieve(params.orderId).then(result => setOrder(result.order))
    }, [getOrder, params.orderId])

    if (!order) return <div>Loading...</div>;
    return <>
        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/analytics/orders"}>Orders</Link></li>
                <li><Link href={`/admin/analytics/orders/${order.id}`}>Order #{order.display_id} Details</Link></li>
                <li>Refund</li>
            </ul>
        </div>
        <PageNameNew title={`Issue Refund for Order #${order.display_id}`}/>
        {order.items.map((item) => (
            <React.Fragment key={item.id}>
                <Formik initialValues={{
                    itemId: item.id,
                    refundServiceFee: false,
                    refundQuantity: 0,
                    refundAmount: 0,
                    serviceFeeRefundAmount: 0
                }} onSubmit={refund}>
                    {props =>
                        <Form>
                            <>
                                <div className={"items-center grid gap-4 grid-cols-2 max-w-md bg-gray-50 p-4 border-2 border-gray-200 rounded-xl"}>
                                    <div className={"col-span-2"}>
                                        <div className={"text-lg font-bold"}>{item.variant.product.title}</div>
                                        <div className={"text-gray-500"}>{toShowtime(item.variant.startsAt)}</div>
                                    </div>


                                    <div>Price/Item</div>
                                    <div> {formatAmount(order?.currency_code, item.unit_price)}</div>

                                    <div>Tax/Item</div>
                                    <div> {formatAmount(order?.currency_code, itemTax(item))} </div>

                                    <>{order?.metadata.serviceFeeInfo && <>
                                        <div className={"flex flex-col"}>Service Fee/Item</div>
                                        <div>{formatAmount(order?.currency_code, getServiceFeePerItem(item.id, order?.metadata.serviceFeeInfo as ItemServiceFeeInfo[]))}</div>
                                        <div className={"flex flex-col"}>
                                            <div>Refund Service Fee</div>
                                            <div className="flex tooltip tooltip-top" data-tip="Refunded services fees are charged to your Stripe account and appear as a separate transaction in Stripe.">
                                                <div className={"text-xs text-gray-500"}>Learn more</div>
                                            </div>
                                        </div>
                                        <div>
                                            <SelectInput optionDisplayField={"name"} optionValueField={"id"}
                                                         name={`refundServiceFee`} options={[
                                                {id: true, name: "Yes"},
                                                {id: false, name: "No"}
                                            ]} onChange={(e: any) => {
                                                props.handleChange(e)
                                                props.values.refundServiceFee = e.target.value === "true"
                                                props.setFieldValue("refundServiceFee", e.target.value === "true")
                                                updateRefundAmount(props, item, order)
                                            }}/>
                                        </div>
                                    </>}</>

                                    <div>Items to Refund</div>
                                    <div>
                                        {item.fulfilled_quantity && <><SelectInput name={`refundQuantity`}
                                                                                   onChange={(e: any) => {
                                                                                       props.handleChange(e)
                                                                                       props.values.refundQuantity = Number(e.target.value)
                                                                                       props.setFieldValue("refundQuantity", Number(e.target.value))
                                                                                       updateRefundAmount(props, item, order)
                                                                                   }}
                                                                                   options={Array.from(Array(item.fulfilled_quantity - (item.returned_quantity ? item.returned_quantity : 0) + 1), (e, i) => i)}
                                        /></>}
                                    </div>

                                    <div></div>
                                    <div>
                                        {props.values.refundAmount !== 0 && <button type="submit"
                                                                                    className={`btn btn-primary ${issuingRefundIndicator ? 'btn-disabled' : ''}`}>
                                            {issuingRefundIndicator === item.id ? 'Issuing Refund...' : `Refund ${formatAmount(order?.currency_code, props.values.refundAmount)}`}
                                        </button>}
                                        {props.values.refundAmount === 0 &&
                                            <button disabled className={"btn disabled"}>Refund</button>}
                                    </div>
                                </div>
                            </>
                        </Form>
                    }
                </Formik>
            </React.Fragment>
        ))}
    </>
}


