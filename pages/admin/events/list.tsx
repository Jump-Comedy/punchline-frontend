import {useGetProductsQuery} from "../../../store/apiSlice";
import AdminLayout from "../../../components/layout/admin-layout";
import Link from "next/link";

export default function ProductListAdmin() {
    const {
        data: products = [],
    }  = useGetProductsQuery()


    return <AdminLayout>
        <div className="overflow-x-auto w-full">
            <table className="table w-full">
                <thead>
                <tr>
                    <th>
                        <label>
                            <input type="checkbox" className="checkbox" />
                        </label>
                    </th>
                    <th>Name</th>
                    <th></th>
                </tr>
                </thead>
                <tbody>
                {products && products.map(p => (
                <tr key={p.id}>
                    <th>
                        <label>
                            <input type="checkbox" className="checkbox" />
                        </label>
                    </th>
                    <td>
                        <div className="flex items-center space-x-3">
                            <div className="avatar">
                                <div className="mask mask-squircle w-12 h-12">
                                    {p.thumbnail && <img src={p.thumbnail} alt="Avatar Tailwind CSS Component" />}
                                </div>
                            </div>
                            <div>
                                <div className="font-bold">{p.title}</div>
                            </div>
                        </div>
                    </td>
                    <th>
                        <Link href={`/admin/events/edit/${p.id}`}>Edit</Link>
                    </th>
                </tr>
                ))}
                </tbody>
            </table>
        </div>
    </AdminLayout>

}