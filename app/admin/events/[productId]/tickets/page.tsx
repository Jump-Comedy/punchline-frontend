"use client"
import {
    useLazyGetProductQuery,
    useLazyGetProductVariantQuery,
    useLazyGetTicketsForVariantQuery
} from "../../../../../store/apiSlice";
import * as React from "react";
import {ReactElement, useEffect, useState} from "react";
import {Product} from "../../../../../models/models";
import {ProductVariant} from "@medusajs/medusa";
import AdminLayout from "../../../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../../../../pages/_app";
import Head from "next/head";
import Link from "next/link";
import {SelectInput} from "../../../../../components/forms/select-input";
import {isProduct} from "../../../../../guards/isProduct";
import {Formik} from "formik";
import {getVariantDisplayTitle} from "../../../../../components/variant-info";
import TicketListGrouped from "../../../../../components/ticket-list-grouped";
import TicketListUngrouped from "../../../../../components/ticket-list-ungrouped";

const Page: NextPageWithLayout = ({params}: any) => {
    const [getProductVariant] = useLazyGetProductVariantQuery()
    const [variant, setVariant] = useState<ProductVariant>()
    const [getProduct] = useLazyGetProductQuery()
    const [product, setProduct] = useState<Product>()
    const [getTicketsForVariant] = useLazyGetTicketsForVariantQuery()
    const [tickets, setTickets] = useState<any>()
    const [showUngrouped, setShowUngrouped] = useState(false)

    useEffect(() => {
        const load = async () => {
            const product = (await getProduct(params.productId)).data
            if (isProduct(product)) {
                setProduct(product)
            }
        }
        load()
    }, [])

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
        {tickets && tickets.length !== 0 && <div>

            Show Ungrouped <input checked={showUngrouped} type="checkbox" className="toggle" onClick={() => setShowUngrouped(!showUngrouped)} />

            <div className={"rounded-box bg-gray-300 p-4 w-72 text-2xl "}>Total Tickets Sold: {tickets.map((t: any) => t[1].length).reduce((partialSum: number, a: number) => partialSum + a, 0)}</div>

            <table className={"table table-compact"}>
                {tickets.map( (t: any) => (<tr key={t[0]}>
                    <td>
                        {t[0] !== "ungrouped" && <div className={"text-xl py-4"}>Tickets: {t[1].length}, Order: {[...new Set(t[1].map((t: any) => t.order.display_id))].join(", ")}</div>}
                        <div>
                            {showUngrouped ? <TicketListUngrouped items={t[1]}/> : <TicketListGrouped items={t[1]}/>}
                        </div>
                    </td>
                </tr>))}
            </table>

        </div>}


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