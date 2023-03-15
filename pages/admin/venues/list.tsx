import * as React from 'react';
import {ReactElement} from 'react';
import {useGetVenuesQuery} from "../../../store/apiSlice";
import AdminLayout from "../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../_app";
import Head from "next/head";
import {Venue} from "../../../models/models";
import {useRouter} from "next/router";

const Page: NextPageWithLayout = () => {

    const router = useRouter()
    const {data: venues} = useGetVenuesQuery();
    return <>
        <Head>
            <title>List Venues</title>
        </Head>
        <>{venues && venues?.length !== 0 ? <div className="overflow-x-auto">
            <table className="table table-compact w-full">
                <thead>
                <tr>
                    <th>Name</th>
                    <th>Address</th>
                    <th>Slug</th>
                </tr>
                </thead>
                <tbody>
                {venues.map((item: Venue) => <tr key={item.id}>
                    <td><button onClick={e => router.push(`/admin/venues/${item.id}`)} className="btn btn-link">{item.name}</button></td>
                    <td>{item.address} {item.city} {item.province}</td>
                    <td>{item.slug}</td>
                </tr>)}
                </tbody>
            </table>
        </div> : 'No venues to manage.'}</>
    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Manage Venues"}>
            {page}
        </AdminLayout>
    )
}