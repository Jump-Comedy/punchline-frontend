import {useCheckInTicketMutation, useLazyGetTicketsQuery, useUpdateEventMutation} from "../../../../store/apiSlice";
import {useEffect, useState} from "react";
import {useRouter} from "next/router";
import {Ticket} from "../../../../models/models";
import AdminLayout from "../../../../components/layout/admin-layout";
import QRCodeScanner from "../../../../components/qr-code-scanner";
import {toast, ToastContainer} from "react-toastify";
import structuredClone from '@ungap/structured-clone';
export default function ManageTickets() {

    const router = useRouter()
    const {productVariantId} = router.query
    const [getTickets]  = useLazyGetTicketsQuery()
    const [tickets, setTickets] = useState<Ticket[]>([])
    const [checkIn] = useCheckInTicketMutation();
    const [scannedTicketIds, setScannedTicketIds] = useState<Map<string, string>>(new Map())


    useEffect(() => {
        if (!productVariantId) return;
        const load = async () => {
            const result = await getTickets(productVariantId as string)
            setTickets(result.data as Ticket[])
        }
        load()

    }, [productVariantId])

    const checkInByTicketId = async (ticketId: string) => {
        if (!scannedTicketIds.has(ticketId)) {
            setScannedTicketIds((ticketIds) => {
                ticketIds.set(ticketId, "scanned")
                return ticketIds
            })
            try {
                const ticket = await checkIn(ticketId).unwrap()
                setTickets(tickets => {
                    const newTickets = structuredClone(tickets)
                    const index = newTickets.findIndex((t: Ticket) => t.id === ticketId)
                    newTickets[index] = ticket
                    return newTickets
                })
                toast.success('Ticket checked in successfully', {position: "top-center"});
            } catch (e) {
                toast.error('Ticket not checked in!!!', {position: "top-center"});
                console.log("ticket not checked in ", e)
            }
        }
    }

    const onScanSuccess = (ticketId: any, decodedResult: any) => {
        checkInByTicketId(ticketId)
    }

    if (!tickets || tickets.length === 0) return <></>
    return <AdminLayout>
            <ToastContainer/>
            <QRCodeScanner onSuccess={onScanSuccess}/>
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
            </AdminLayout>
}