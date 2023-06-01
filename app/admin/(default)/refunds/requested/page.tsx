"use client"
import {PageName} from "../../../../../components/page-name";
import {useGetReturnsQuery} from "../../../../../store/apiSlice";
import TableWrapper from "../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../components/tables/table-column";
import CustomerBasicInfo from "../../../../../components/customer-basic-info";
import {toShowtime} from "../../../../../utils/date";
import {formatAmount} from "../../../../../utils/price";
import Button from "../../../../../components/forms/button";
import {Return} from "@medusajs/medusa";
import {useMedusa} from "../../../../../hooks/medusa";
import {useAppDispatch} from "../../../../../store/store";
import {addError, addSuccess, clearMessages} from "../../../../../store/messages-slice";
import {RefundTabs} from "../../../../../components/refund-tabs";
import TableLink from "../../../../../components/tables/table-link";
import {useState} from "react";

export default function Page() {

    const {data: returns, refetch} = useGetReturnsQuery("requested")
    const {medusa} = useMedusa()
    const dispatch = useAppDispatch()
    const [refundingLoader, setRefundingLoader] = useState("")

    const issueRefund = async (ret: Return) => {
        dispatch(clearMessages())
        try {
            setRefundingLoader(ret.id)
            await medusa.admin.returns.receive(ret.id, {
                refund: ret.refund_amount,
                items: ret.items.map(i => ({item_id: i.item_id, quantity: i.quantity}))
            })
            dispatch(addSuccess("Successfully refunded"))
            await refetch()
            setRefundingLoader("")
        } catch (e: any) {
            setRefundingLoader("")
            dispatch(addError("Problem refunding"))
        }
    }
    if (!returns || !returns.items) return <div>Loading...</div>
    return <>
        <PageName title={"Requested Refunds"}/>
        <RefundTabs activeId={"refunds-requested"}/>
        {returns.items && returns.items.length !== 0 ? <TableWrapper>
            <thead className="bg-gray-50">
            <TableColumn heading={true}>Order ID</TableColumn>
            <TableColumn heading={true}>Event</TableColumn>
            <TableColumn heading={true}>Customer</TableColumn>
            <TableColumn heading={true}>Amount</TableColumn>
            <TableColumn heading={true}>Issue Refund</TableColumn>
            </thead>
            <tbody className="divide-y divide-gray-200 bg-white">
            {returns.items.map(r => <tr key={r.id}>
                <TableColumn>
                    <TableLink href={`/admin/analytics/orders/${r.order.id}`}>{r.order.display_id}</TableLink>
                </TableColumn>
                <TableColumn>
                    {r.items.map(r => <div key={r.item_id}>
                        {r.item.title} / {toShowtime(r.item.variant?.options[0].value)}
                        <div className={"text-gray-500"}>Quantity: {r.requested_quantity}</div>
                    </div>)}
                </TableColumn>
                <TableColumn>
                    <CustomerBasicInfo customer={r.order.customer}/>
                </TableColumn>
                <TableColumn>
                    {formatAmount(r.order.currency_code, r.refund_amount)}
                </TableColumn>
                <TableColumn>
                    <Button onClick={() => issueRefund(r)}>{refundingLoader === r.id ? 'Refunding...' : 'Issue Refund'}</Button>
                </TableColumn>
            </tr>)}
            </tbody>
        </TableWrapper> : <div>No requested returns exist.</div>}
    </>
}