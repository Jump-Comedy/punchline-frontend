import {
    useCheckInTicketMutation,
    useLazyGetProductVariantQuery,
    useLazyGetTicketsQuery
} from "../../../../store/apiSlice";
import {ReactElement, useEffect, useRef, useState} from "react";
import {useRouter} from "next/router";
import {Ticket} from "../../../../models/models";
import QRCodeScanner from "../../../../components/qr-code-scanner";
import {toast, ToastContainer} from "react-toastify";
import structuredClone from '@ungap/structured-clone';
import {ProductVariant} from "@medusajs/medusa";
import {toShowtime} from "../../../../utils/date";
import AdminLayout from "../../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../../_app";
import Head from "next/head";
import * as React from "react";
import Link from "next/link";

const Page: NextPageWithLayout = () => {
    const router = useRouter()
    const {productVariantId} = router.query
    const [getTickets] = useLazyGetTicketsQuery()
    const [getProductVariant] = useLazyGetProductVariantQuery()
    const [tickets, setTickets] = useState<Ticket[]>([])
    const [variant, setVariant] = useState<ProductVariant>()
    const [originalTickets, setOriginalTickets] = useState<Ticket[]>([])
    const searchTermRef = useRef(null)

    const [checkIn] = useCheckInTicketMutation();
    const [scannedTicketIds, setScannedTicketIds] = useState<Map<string, string>>(new Map())


    useEffect(() => {
        if (!productVariantId) return;
        const loadTickets = async () => {
            const result = await getTickets(productVariantId as string)
            const tickets = result.data as Ticket[]
            setTickets(tickets)
            setOriginalTickets(tickets)
        }
        const loadVariant = async () => {
            setVariant((await getProductVariant(productVariantId as string)).data)
        }
        loadTickets()
        loadVariant()

    }, [productVariantId, getProductVariant, getTickets])

    function replaceIndexOfTicketIdWithTicket(tickets: Ticket[], ticketId: string, ticket: Ticket) {
        const newTickets = structuredClone(tickets)
        const index = newTickets.findIndex((t: Ticket) => t.id === ticketId)
        newTickets[index] = ticket
        return newTickets
    }

    const checkInByTicketId = async (ticketId: string) => {
        if (!scannedTicketIds.has(ticketId)) {
            setScannedTicketIds((ticketIds) => {
                ticketIds.set(ticketId, "scanned")
                return ticketIds
            })
            try {
                const ticket = await checkIn(ticketId).unwrap()
                setTickets(tickets => replaceIndexOfTicketIdWithTicket(tickets, ticketId, ticket))
                setOriginalTickets(tickets => replaceIndexOfTicketIdWithTicket(tickets, ticketId, ticket))
                toast.success('Ticket checked in successfully', {position: "top-center"});
            } catch (e) {
                toast.error('Ticket not checked in!!!', {position: "top-center"});
            }
        }
    }

    const onScanSuccess = (ticketId: any, decodedResult: any) => {
        checkInByTicketId(ticketId)
    }

    const searchTickets = (e: any) => {
        const term = e.target.value.trim()
        if (term === "") {
            setTickets(originalTickets)
            return
        }
        const searchTermLower = term.toLowerCase()
        const newTickets = originalTickets.filter(t =>
            t.order.display_id.toString().toLowerCase().includes(searchTermLower) ||
            t.order.email.toLowerCase().includes(searchTermLower) ||
            t.id.slice(-4).toLowerCase().includes(searchTermLower))
        setTickets(newTickets)
    }

    const clearSearchTerm = () => {
        setTickets(originalTickets)
        // @ts-ignore
        searchTermRef.current.value = ""
    }

    if (!tickets || !variant) return <></>
    return <>
        <Head>
            <title>Scan Tickets</title>
        </Head>
        <div className="text-sm breadcrumbs">
            <ul>
                <li><Link href={"/admin/events/list"}>Manage Events</Link></li>
                <li><Link href={`/admin/events/edit${variant.product.id}`}>Edit {variant.product.title}</Link></li>
                <li>Scan Tickets for {variant.title}</li>
            </ul>
        </div>
            <ToastContainer/>
        <div className="mb-6">
            <QRCodeScanner onSuccess={onScanSuccess}/>
        </div>
        <div className="mb-6">
            <div className="flex flex-wrap">
                <div>
                    <input onChange={searchTickets} ref={searchTermRef} type="text" placeholder="Search by Order ID, Ticket Number or Email" className="input input-bordered w-full max-w-xs" />
                </div>
                <div className={"pl-6"}><button onClick={clearSearchTerm} className="btn btn-accent btn-info">Clear Search</button></div>
            </div>

        </div>

            <div className="overflow-x-auto">
                <table className="table table-compact w-full">
                    <thead>
                    <tr>
                        <th>Ticket ID</th>
                        <th>Order Number</th>
                        <th>Email</th>
                        <th>Status</th>
                        <th></th>
                    </tr>
                    </thead>
                    <tbody>
                        {tickets.map(t => (
                            <tr key={t.id}>
                                <td>{t.id.slice(-4)}</td>
                                <td>{t.order.display_id}</td>
                                <td>{t.order.email}</td>
                                <td>{t.status}</td>
                                <td>{t.status !== "checked" && <button onClick={e => checkInByTicketId(t.id)} className="btn btn-outline btn-info">Check In</button>}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Scan Tickets"}>
            {page}
        </AdminLayout>
    )
}