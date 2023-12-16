"use client"
import {formatAmount} from "../utils/price";
import {Order} from "@medusajs/medusa";
import {formatDate} from "../utils/date";
import CustomerBasicInfo from "./customer-basic-info";
import TableWrapper from "./tables/table-wrapper";
import TableColumn from "./tables/table-column";
import * as React from "react";
import {useRef, useState} from "react";
import TableLink from "./tables/table-link";
import {useToastErrorHandler} from "../hooks/toast-error-handler";
import downloadFile from "../utils/download-file";
import {usePublicDownloadPdfByOrderIdMutation, useSendCustomerTicketsMutation} from "../store/apiSlice";
import {FaCircleNotch} from "react-icons/fa";

type OrderListProps = {
    orders: Partial<Order>[] | undefined
    hideTotals?: boolean
}

export default function OrderList({orders, hideTotals}: OrderListProps) {

    const [downloadPdfByOrderId] = usePublicDownloadPdfByOrderIdMutation()
    const [sendCustomerTickets] = useSendCustomerTicketsMutation()
    const downloadLinkRef = useRef<any>(null)
    const [sendingTicketsLoader, setSendingTicketsLoader] = useState("")

    const downloadTickets = useToastErrorHandler(async (orderId: string) => {
        const blobUrl = await downloadPdfByOrderId(orderId).unwrap()
        await downloadFile(blobUrl, `comedy-tickets.pdf`, downloadLinkRef)
    }, "Tickets Downloaded")

    const sendCustomerTicketsHandler = useToastErrorHandler(async (orderId: string) => {
        setSendingTicketsLoader(orderId)
        await sendCustomerTickets(orderId).unwrap()
        setSendingTicketsLoader("")
    }, "Sent tickets to customer", (e: any) => {
        setSendingTicketsLoader("")
    })

    if (!orders) return <div></div>
    if (orders.length === 0) {
        return <p>No orders found.</p>
    }

    return <>{orders && orders?.length !== 0 && <TableWrapper>
            <thead className="bg-gray-50">
            <tr>
                <TableColumn heading={true}>Order</TableColumn>
                <TableColumn heading={true}>Date Added</TableColumn>
                {!hideTotals && <TableColumn heading={true}>Total</TableColumn>}
                <TableColumn heading={true}>Download Tickets</TableColumn>
                <TableColumn heading={true}>Send Customer Tickets</TableColumn>
                <TableColumn heading={true}>Customer</TableColumn>
            </tr>
            </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
            {orders.map((item: any) => <tr key={item.id}>
                <TableColumn><TableLink href={`/admin/analytics/orders/${item.id}`}>{item.display_id}</TableLink></TableColumn>
                <TableColumn>{formatDate(item.created_at)}</TableColumn>
                {!hideTotals && <TableColumn>{formatAmount(item.currency_code, item.total)}</TableColumn>}
                <TableColumn>
                    <button className={"link"} onClick={() => downloadTickets(item.id)}>Download Tickets</button>
                </TableColumn>
                <TableColumn>
                    <div className={"flex"}>
                        {sendingTicketsLoader === item.id && <FaCircleNotch className={"fa-spin h-4 w-4"}/>}
                        {sendingTicketsLoader !== item.id && <button className={"link"} onClick={ () => sendCustomerTicketsHandler(item.id)}>Send Customer Tickets</button>}
                    </div>

                </TableColumn>
                <TableColumn><TableLink href={`/admin/analytics/customers/orders/${item.customer.id}`}><CustomerBasicInfo customer={item.customer}/></TableLink></TableColumn>
            </tr>)}
            </tbody>
    </TableWrapper>}

        <a ref={downloadLinkRef}></a>

    </>
}
