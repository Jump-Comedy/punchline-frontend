import {useLazyGetTicketsQuery} from "../../../../store/apiSlice";
import {useEffect, useState} from "react";
import {useRouter} from "next/router";
import {Ticket} from "../../../../models/models";
import AdminLayout from "../../../../components/layout/admin-layout";

export default function ManageTickets() {

    const router = useRouter()
    const {productVariantId} = router.query
    const [getTickets]  = useLazyGetTicketsQuery()
    const [tickets, setTickets] = useState<Ticket[]>([])

    useEffect(() => {
        if (!productVariantId) return;
        const load = async () => {
            const result = await getTickets(productVariantId as string)
            setTickets(result.data as Ticket[])
        }
        load()
    }, [productVariantId])

    if (!tickets || tickets.length === 0) return <></>
    return <AdminLayout>
            <div className="overflow-x-auto">
                <table className="table table-compact w-full">
                    <thead>
                    <tr>
                        <th>Ticket ID</th>
                        <th>Order Number</th>
                        <th>Email</th>
                        <th>Status</th>
                    </tr>
                    </thead>
                    <tbody>
                        {tickets.map(t => (
                            <tr key={t.id}>
                                <td>{t.id.slice(-4)}</td>
                                <td>{t.order.display_id}</td>
                                <td>{t.order.email}</td>
                                <td>{t.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            </AdminLayout>
}