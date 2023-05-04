import {
    useLazyGetProductQuery,
    useLazyGetProductVariantQuery,
    useLazyGetTicketsForVariantQuery
} from "../../../../store/apiSlice";
import * as React from "react";
import {ReactElement, useEffect, useState} from "react";
import {useRouter} from "next/router";
import {Product} from "../../../../models/models";
import {ProductVariant} from "@medusajs/medusa";
import AdminLayout from "../../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../../_app";
import Head from "next/head";
import Link from "next/link";
import {SelectInput} from "../../../../components/forms/select-input";
import {isProduct} from "../../../../guards/isProduct";
import {Formik} from "formik";
import {getVariantDisplayTitle} from "../../../../components/variant-info";
import CustomerBasicInfo from "../../../../components/customer-basic-info";

const Page: NextPageWithLayout = () => {
    const router = useRouter()
    const {productId} = router.query
    const [getProductVariant] = useLazyGetProductVariantQuery()
    const [variant, setVariant] = useState<ProductVariant>()
    const [getProduct] = useLazyGetProductQuery()
    const [product, setProduct] = useState<Product>()
    const [getTicketsForVariant] = useLazyGetTicketsForVariantQuery()
    const [tickets, setTickets] = useState<any>()

    useEffect(() => {
        if (!productId) return;

        const load = async () => {
            const product = (await getProduct(productId as string)).data
            if (isProduct(product)) {
                setProduct(product)
            }
        }
        load()
    }, [productId])

    const loadVariant = async (productVariantId: string) => {
        const variant = (await getProductVariant(productVariantId)).data as ProductVariant
        setVariant(variant)
        const tickets = await getTicketsForVariant(variant.id).unwrap()
        setTickets(tickets)

    }

    if (!product) return <div>Loading...</div>
    return <>
        <Head>
            <title>Scan Tickets</title>
        </Head>
        <div className="text-sm breadcrumbs mb-2">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li>View Tickets for {product.title}</li>
            </ul>
        </div>
        <div className="mb-6">
            <div className="form-control w-full max-w-xs">
                <Formik initialValues={{}} onSubmit={e => console.log("s")}>
                    <SelectInput label="Select a Show" className="select select-bordered"
                         name="variantId" optionDisplayField={(v: any) => getVariantDisplayTitle(v, false)}
                         onChange={(e: any) => loadVariant(e.target.value)}
                         optionValueField="id" defaultDisplay="Select a Show"
                         options={product?.variants}/></Formik>
            </div>
        </div>
        {tickets && tickets.length !== 0 && <div className={"rounded-box bg-gray-300 p-4 w-72 text-2xl "}>Total Tickets Sold: {tickets.map((t: any) => t[1].length).reduce((partialSum: number, a: number) => partialSum + a, 0)}</div>}
        {tickets && tickets.length !== 0 && <table className={"table table-compact"}>
            {tickets.map( (t: any) => (<tr key={t[0]}>
                <td>
                    {t[0] !== "ungrouped" && <div className={"text-xl py-4"}>Tickets: {t[1].length}, Order: {[...new Set(t[1].map((t: any) => t.order.display_id))].join(", ")}</div>}
                    <div>
                        <table className={"table table-zebra table-compact"}>
                            <thead>
                            <tr>
                            <td>Ticket</td>
                            <td>Order</td>
                            <td>Customer</td>
                            </tr>
                            </thead>
                            <tbody>
                        {t[1].map( (t: any) => (
                            <tr key={t.id}>
                                <td>{t.id.substr(-4)}</td>
                                <td>{t.order.display_id}</td>
                                <td><CustomerBasicInfo customer={t.order.customer}/></td>
                            </tr>
                        ))}
                            </tbody>
                        </table>
                    </div>
                </td>
            </tr>))}
        </table>
        }
    </>
}

export default Page

Page.getLayout = function getLayout(page: ReactElement) {
    return (
        <AdminLayout pageName={"View Tickets"}>
            {page}
        </AdminLayout>
    )
}