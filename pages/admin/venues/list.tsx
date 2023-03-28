import * as React from 'react';
import {ReactElement} from 'react';
import {useGetVenuesQuery} from "../../../store/apiSlice";
import AdminLayout from "../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../_app";
import Head from "next/head";
import {Venue} from "../../../models/models";
import {useRouter} from "next/router";
import {MapIcon} from "@heroicons/react/solid";
import {ROLE_ADMIN, ROLE_CLUB_MANAGER, ROLE_ORGANIZER, useAdminUser} from "../../../hooks/admin-user";
import Link from "next/link";

const Page: NextPageWithLayout = () => {

    const router = useRouter()
    const {data: venues} = useGetVenuesQuery();
    const {hasRole} = useAdminUser()
    return <>
        <Head>
            <title>List Venues</title>
        </Head>
        {hasRole([ROLE_CLUB_MANAGER, ROLE_ADMIN]) && <Link className={"float-right mb-6 btn btn-accent"} href={`/admin/venues/create`}>Create Venue</Link>}
        <>{venues && venues?.length !== 0 ? <div className="overflow-x-auto w-full">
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