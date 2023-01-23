import {useGetAdminUsersQuery} from "../../../store/apiSlice";
import AdminLayout from "../../../components/layout/admin-layout";
import {User} from "@medusajs/medusa";
import Link from "next/link";

export default function UserList() {
    const {
        data: users = [],
        isLoading
    }  = useGetAdminUsersQuery()


    return <AdminLayout pageName={"Admin User List"}>
        <div className="mb-6">
            <Link href={"/admin/users/create"}><button className="btn btn-active btn-primary">Create User</button></Link>
        </div>
        {!isLoading && <table className="table w-full">
            <thead>
            <tr>
                <th>Email</th>
                <th>Metadata</th>
            </tr>
            </thead>
            <tbody>
            {users.map((item: User) => <tr key={item.id}>
                <td>{item.email}</td>
                <td>{JSON.stringify(item.metadata)}</td>
            </tr>)}
            </tbody>
        </table>}
    </AdminLayout>
}
