import {useGetAdminUsersQuery, useResetConnectedAccountMutation} from "../../../store/apiSlice";
import {User} from "@medusajs/medusa";
import Link from "next/link";
import {useRouter} from "next/router";
import {ReactElement} from "react";
import AdminLayout from "../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../_app";
import {addError, addSuccess} from "../../../store/messages-slice";
import {useAppDispatch} from "../../../store/store";
import Head from "next/head";
import * as React from "react";

const Page: NextPageWithLayout = () => {
    const router = useRouter()
    const {
        data: users = [],
        isLoading
    }  = useGetAdminUsersQuery()
    const dispatch = useAppDispatch()

    const [resetConnectedAccount] = useResetConnectedAccountMutation();

    const resetConnectedAccountHandler = async (id: string) => {
        try {
            await resetConnectedAccount({userId: id}).unwrap()
            dispatch(addSuccess("Account reset"))
        } catch (e: any) {
            dispatch(addError(e.data.error))
        }
    }


    return <>
        <Head>
            <title>Manage Users</title>
        </Head>
        <div className="mb-6">
            <Link href={"/admin/users/create"}><button className="btn btn-active btn-primary">Create User</button></Link>
        </div>
        {!isLoading && <table className="table w-full">
            <thead>
            <tr>
                <th></th>
                <th>Email</th>
                <th>Reset Stripe</th>
                <th>Metadata</th>
            </tr>
            </thead>
            <tbody>
            {users.map((item: User) => <tr key={item.id}>
                <td><button onClick={e => router.push(`/admin/users/${item.id}`)} className="btn btn-link">Edit</button></td>
                <td>{item.email}</td>
                <td><button onClick={e => resetConnectedAccountHandler(item.id)} className="btn btn-link">Reset Stripe</button></td>

                <td>{JSON.stringify(item.metadata)}</td>
            </tr>)}
            </tbody>
        </table>}</>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Admin User List"}>
            {page}
        </AdminLayout>
    )
}