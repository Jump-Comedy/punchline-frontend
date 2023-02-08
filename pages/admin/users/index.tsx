import {useGetAdminUsersQuery} from "../../../store/apiSlice";
import {User} from "@medusajs/medusa";
import Link from "next/link";
import {useRouter} from "next/router";
import {ReactElement} from "react";
import AdminLayout2 from "../../../components/layout/admin-layout2";
import {NextPageWithLayout} from "../../_app";

const Page: NextPageWithLayout = () => {
    const router = useRouter()
    const {
        data: users = [],
        isLoading
    }  = useGetAdminUsersQuery()


    return <>
        <div className="mb-6">
            <Link href={"/admin/users/create"}><button className="btn btn-active btn-primary">Create User</button></Link>
        </div>
        {!isLoading && <table className="table w-full">
            <thead>
            <tr>
                <th></th>
                <th>Email</th>
                <th>Metadata</th>
            </tr>
            </thead>
            <tbody>
            {users.map((item: User) => <tr key={item.id}>
                <td><button onClick={e => router.push(`/admin/users/${item.id}`)} className="btn">Edit</button></td>
                <td>{item.email}</td>
                <td>{JSON.stringify(item.metadata)}</td>
            </tr>)}
            </tbody>
        </table>}</>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout2 pageName={"Admin User List"}>
            {page}
        </AdminLayout2>
    )
}