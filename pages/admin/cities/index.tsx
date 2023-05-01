import {useGetCitiesQuery} from "../../../store/apiSlice";
import Link from "next/link";
import {useRouter} from "next/navigation";
import * as React from "react";
import {ReactElement} from "react";
import AdminLayout from "../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../_app";
import Head from "next/head";
import {City} from "../../../models/models";

const Page: NextPageWithLayout = () => {
    const router = useRouter()
    const {
        data: cities = [],
        isLoading
    }  = useGetCitiesQuery()

    return <>
        <Head>
            <title>Manage Comics</title>
        </Head>
        <div className="mb-6">
            <Link href={"/admin/cities/create"}><button className="btn btn-active btn-primary">Add City</button></Link>
        </div>
        {!isLoading && <table className="table w-full">
            <thead>
            <tr>
                <th>Name</th>
                <th>Slug</th>
            </tr>
            </thead>
            <tbody>
            {cities.map((item: City) => <tr key={item.id}>
                <td><button onClick={e => router.push(`/admin/cities/${item.id}/edit`)} className="btn btn-link">{item.name}</button></td>
                <td>{item.slug}</td>
            </tr>)}
            </tbody>
        </table>}</>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Manage Cities"}>
            {page}
        </AdminLayout>
    )
}