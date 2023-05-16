import {ReactElement} from "react";
import Head from "next/head";
import {useGetAccountsQuery} from "../../../store/apiSlice";
import AdminLayout from "../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../_app";
import * as React from "react";
import Link from "next/link";

const Page: NextPageWithLayout = () => {
    const {data: accounts = []}  = useGetAccountsQuery()

    return <>
        <Head>
            <title>Accounts</title>
        </Head>
        {<Link href={"/admin/accounts/create"} className={"float-right mb-6 btn btn-accent"}>Create Account</Link>}
        <div className="overflow-x-auto w-full">
            <table className="table w-full">
                <thead>
                    <th>Name</th>
                    <th>Payment Info</th>
                <th>Edit</th>
                </thead>
                <tbody>
            {accounts.map(a => (
                <tr key={a.id}>
                    <td>{a.name}</td>
                    <td>{a.paymentDestinations.map(pd => (

                        <div key={pd.id} className={"flex gap-1 flex-wrap"}>
                        <span className={"badge"}>{pd.identifier}</span>
                        <span className="badge">{pd.paymentAccountId}</span>
                            <span className="badge">{pd.currency}</span>
                            {pd.paymentAccountMetadata && <>
                            <span className={"badge"}>{pd.paymentAccountMetadata?.id as string}</span>
                            <span className={"badge"}>{(pd.paymentAccountMetadata?.charges_enabled as string).toString()}</span>
                            <span className={"badge"}>{(pd.paymentAccountMetadata?.payouts_enabled as string).toString()}</span>
                            <span className={"badge"}>{(pd.paymentAccountMetadata?.details_submitted as string).toString()}</span>
                            <span className={"badge"}>{(pd.paymentAccountMetadata?.charges_enabled as string).toString()}</span>
                                <span className={"badge"}>{pd.paymentAccountMetadata.default_currency as string}</span>

                            </>}

                        </div>

                    ))}</td>
                    <td><Link className={"btn btn-secondary"} href={`/admin/accounts/${a.id}/edit`}>Edit</Link></td>
                </tr>
            ))}
                </tbody>
        </table>
        </div>
    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Accounts"}>
            {page}
        </AdminLayout>
    )
}