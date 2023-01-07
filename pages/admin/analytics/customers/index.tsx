import {useGetCustomersQuery} from "../../../../store/apiSlice";
import AdminLayout from "../../../../components/layout/admin-layout";

export default function CustomerList() {
    const {
        data: paginatedList = {
            items: []
        },
    }  = useGetCustomersQuery()

    if (!paginatedList.items || paginatedList.items.length === 0) return <></>
    return <AdminLayout><div className="overflow-x-auto">
        <table className="table w-full">
            <thead>
            <tr>
                <th>Email</th>
                <th># of Orders</th>
            </tr>
            </thead>
            <tbody>
            {paginatedList.items.map((item: any) => <tr>
                <td>{item.email}</td>
                <td>{item.orders.length}</td>
            </tr>)}
            </tbody>
        </table>
    </div></AdminLayout>
}