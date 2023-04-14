import * as React from "react";
import {ReactElement} from "react";
import Head from "next/head";
import {useGetProductCategoriesForUserQuery} from "../../../store/apiSlice";
import AdminLayout from "../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../_app";
import Link from "next/link";

const Page: NextPageWithLayout = () => {
    const {data: productCategories = []}  = useGetProductCategoriesForUserQuery({topLevel: true})

    return <>
        <Head>
            <title>Product Categories</title>
        </Head>
        {<Link href={"/admin/product-categories/create"} className={"float-right mb-6 btn btn-accent"}>Create Category</Link>}
        <div className="overflow-x-auto w-full">
            <table className="table w-full">
                <thead>
                <th>Name</th>
                <th>Edit</th>
                </thead>
                <tbody>
                {productCategories.map(a => (
                    <tr key={a.id}>
                        <td>{a.name}</td>
                        <td><Link className={"btn btn-secondary"} href={`/admin/product-categories/${a.id}/edit`}>Edit</Link></td>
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
        <AdminLayout pageName={"Product Categories"}>
            {page}
        </AdminLayout>
    )
}