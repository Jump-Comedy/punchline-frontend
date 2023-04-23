import {useDeleteProductMutation, useLazyGetProductsToManageQuery} from "../../../store/apiSlice";
import Link from "next/link";
import {useRouter} from "next/router";
import {toShowtime} from "../../../utils/date";
import {useAppDispatch} from "../../../store/store";
import {addSuccess} from "../../../store/messages-slice";
import * as React from "react";
import {ReactElement, useEffect, useState} from "react";
import {NextPageWithLayout} from "../../_app";
import AdminLayout from "../../../components/layout/admin-layout";
import Head from "next/head";
import Image from "next/image";
import {ManageProductsListMobile} from "../../../components/manage-products-list-mobile";
import {Product} from "../../../models/models";

const Page: NextPageWithLayout = () => {

    const [getProducts] = useLazyGetProductsToManageQuery()
    const [products, setProducts] = useState<Product[]>()

    useEffect(() => {
        const load = async () => {
            const products = await getProducts()
            setProducts(products.data as Product[])
        }
        load()
    }, [getProducts])

    const [deleteProduct] = useDeleteProductMutation();
    const router = useRouter()
    const dispatch = useAppDispatch()

    const deleteProductHandler = async (e: any, id: string) => {
        e.preventDefault()
        await deleteProduct(id)
        dispatch(addSuccess("Product deleted"))
    }

    return <>
        <Head>
            <title>Manage Events</title>
        </Head>
        {<Link className={"float-right mb-6 btn btn-accent"} href={`/admin/events/create`}>Create Event</Link>}
        <div className={"md:hidden"}><ManageProductsListMobile products={products} deleteProductHandler={deleteProductHandler}/></div>
        <div className="hidden md:block overflow-x-auto w-full">
            <table className="table w-full">
                <thead>
                <tr>
                    <th></th>
                    <th>Name</th>
                    <th>Orders</th>
                    <th>Analytics</th>
                    <th>Promo Codes</th>
                    <th>Send Email</th>
                    <th>Scan Tickets</th>
                    <th>Delete</th>
                </tr>
                </thead>
                <tbody>
                {products && products.map( (p) => (
                <tr key={p.id}>
                    <td>
                        <div className="flex items-center space-x-3">
                            <div className="avatar">
                                <div className="mask mask-squircle w-12 h-12">
                                    {p.thumbnail && <Image src={p.thumbnail} alt={p.title} width={75} height={75}/>}
                                </div>
                            </div>
                        </div>
                    </td>
                    <td>
                        <Link className={"btn-link"} href={`/admin/events/${p.id}/edit`}>{p.title}</Link>
                    </td>
                    <td>
                        <Link className={"btn-link"} href={`/admin/events/${p.id}/orders`}>View Orders</Link>
                    </td>
                    <td>
                        <Link className={"btn-link"} href={`/admin/events/${p.id}/analytics`}>Analytics</Link>
                    </td>
                    <td>
                        <Link className={"btn-link"} href={`/admin/events/${p.id}/discounts`}>Promo Codes</Link>
                    </td>
                    <td>
                        <Link className={"btn-link"} href={`/admin/email/by-product?productId=${p.id}`}>Send Email</Link>
                    </td>
                    <td>
                        <Link className={"btn-link"} href={`/admin/events/${p.id}/scan`}>Scan Tickets</Link>
                    </td>
                    <td>
                        <Link href={"#"} className={"btn btn-error"} onClick={e => deleteProductHandler(e, p.id)}>Delete</Link>
                    </td>
                </tr>
                ))}
                </tbody>
            </table>
        </div></>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"Manage Events"}>
           {page}
        </AdminLayout>
    )
}