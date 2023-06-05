"use client"
import {
    useLazyGetProductQuery,
    useLazyGetProductVariantQuery,
    useLazyGetTicketsForVariantQuery
} from "../../../../../../store/apiSlice";
import * as React from "react";
import {ReactElement, useEffect, useState} from "react";
import {Product, Ticket} from "../../../../../../models/models";
import {ProductVariant} from "@medusajs/medusa";
import AdminLayout from "../../../../../../components/layout/admin-layout";
import {NextPageWithLayout} from "../../../../../../pages/_app";
import Head from "next/head";
import Link from "next/link";
import {SelectInput} from "../../../../../../components/forms/select-input";
import {isProduct} from "../../../../../../guards/isProduct";
import {Formik} from "formik";
import {getVariantDisplayTitle} from "../../../../../../components/variant-info";
import TicketListGrouped from "../../../../../../components/ticket-list-grouped";
import TicketListUngrouped from "../../../../../../components/ticket-list-ungrouped";
import {EventTabs} from "../../../../../../components/event-tabs";
import {PageName} from "../../../../../../components/page-name";
import TableWrapper from "../../../../../../components/tables/table-wrapper";

function getTotalTicketsSold(tickets: Ticket[]) {
    return tickets.map((t: any) => t[1].length).reduce((partialSum: number, a: number) => partialSum + a, 0)
}

function getSummaryInfo(obj: any) {
    const ordersSet = [...new Set(obj.map((t: any) => t.order.display_id))]
    const numOrders = ordersSet.length
    const ordersString = ordersSet.join(", ")
    const numTickets = obj.length
    return {
        numOrders,
        ordersString,
        numTickets
    }
}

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
        <EventTabs activeId={"tickets"} productId={params.productId}/>
        <div className="text-sm breadcrumbs mb-2">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li>View Tickets for {product.title}</li>
            </ul>
        </div>
        <PageName title={"Event Tickets"}/>

        <div className="mb-6">
            <div className="form-control w-full max-w-xs">
                <Formik initialValues={{}} onSubmit={e => console.log("s")}>
                    <SelectInput label="Select a Show"
                         name="variantId" optionDisplayField={(v: any) => getVariantDisplayTitle(v, false)}
                         onChange={(e: any) => loadVariant(e.target.value)}
                         optionValueField="id" defaultDisplay="Select a Show"
                         options={product?.variants}/></Formik>
            </div>
        </div>
        {tickets && tickets.length !== 0 && <div>

            Show Ungrouped <input checked={showUngrouped} type="checkbox" className="toggle" onClick={() => setShowUngrouped(!showUngrouped)} />

            <div>
                <dl className="my-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
                        <div  className="px-4 py-5 bg-white shadow rounded-lg overflow-hidden sm:p-6">
                            <dt className="text-sm font-medium text-gray-500 truncate">Total Tickets Sold</dt>
                            <dd className="mt-1 text-3xl font-semibold text-gray-900">{getTotalTicketsSold(tickets)}</dd>
                        </div>
                </dl>
            </div>

            <TableWrapper skipPadding={true}>
                {showUngrouped ?         <thead className="bg-gray-200">
                <tr>
                    <th className={"text-left p-1 text-xs"}>Ticket</th>
                    <th className={"text-left p-1 text-xs"}>Order</th>
                    <th className={"text-left p-1 text-xs"}>Customer</th>
                </tr>
                </thead>

                    : <thead className="bg-gray-200">
                    <tr>
                        <th className={"text-left p-1 text-xs"}># Tickets</th>
                        <th className={"text-left p-1 text-xs"}>Order</th>
                        <th className={"text-left p-1 text-xs"}>Customer</th>
                    </tr>
                    </thead>


                }

                <tbody className="divide-y divide-gray-200 bg-white">
                {tickets.map( (t: any) => (<React.Fragment key={t[0]}>

                    {t[0] !== "ungrouped" && <>
                        {getSummaryInfo(t[1]).numOrders > 1 &&
                                            <tr>

                                                <td className={"bg-yellow-400 p-1 text-xs"} colSpan={3}>Multi-Order Group: {getSummaryInfo(t[1]).numTickets} tickets in {getSummaryInfo(t[1]).numOrders} orders.</td>
                                            </tr>
                    }
                    </>}

                            {showUngrouped ? <TicketListUngrouped items={t[1]}/> : <TicketListGrouped items={t[1]}/>}
                </React.Fragment>))}
                </tbody>
            </TableWrapper>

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