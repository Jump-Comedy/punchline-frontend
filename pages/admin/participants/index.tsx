import {useGetParticipantsQuery} from "../../../store/apiSlice";
import Link from "next/link";
import {useRouter} from "next/navigation";
import * as React from "react";
import {ReactElement} from "react";
import AdminLayout from "../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../_app";
import Head from "next/head";
import {Participant} from "../../../models/models";
import Image from "next/image";

const Page: NextPageWithLayout = () => {
    const router = useRouter()
    const {
        data: users = [],
        isLoading
    }  = useGetParticipantsQuery()

    return <>
        <Head>
            <title>Manage Comics</title>
        </Head>
        <div className="mb-6">
            <Link href={"/admin/participants/create"}><button className="btn btn-active btn-primary">Add Comic</button></Link>
        </div>
        {!isLoading && <table className="table w-full">
            <thead>
            <tr>
                <th>Name</th>
                <th>Picture</th>
            </tr>
            </thead>
            <tbody>
            {users.map((item: Participant) => <tr key={item.id}>
                <td><button onClick={e => router.push(`/admin/participants/${item.id}`)} className="btn btn-link">{item.name}</button></td>
                <td>{item.picture && <Image src={item.picture} alt={item.name} width={50} height={50}/>}</td>
            </tr>)}
            </tbody>
        </table>}</>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Manage Comics"}>
            {page}
        </AdminLayout>
    )
}