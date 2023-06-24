"use client"
import {
    useCloneEventMutation,
    useDeleteProductMutation,
    useLazyGetProductsToManageQuery
} from "../../../../store/apiSlice";
import {useAppDispatch} from "../../../../store/store";
import {addError, addSuccess} from "../../../../store/messages-slice";
import * as React from "react";
import {useCallback, useEffect, useState} from "react";
import Head from "next/head";
import Image from "next/image";
import {Product, ProductVariant} from "../../../../models/models";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../../../utils/toast-options";
import TableColumn from "../../../../components/tables/table-column";
import TableLink from "../../../../components/tables/table-link";
import TableWrapper from "../../../../components/tables/table-wrapper";
import TableActionHeader from "../../../../components/tables/table-action-header";
import {defaultPaginationInput, PaginationInput, usePagination} from "../../../../hooks/pagination";
import ReactPaginate from "react-paginate";
import EmptyListState from "../../../../components/empty-list-state";

export default function Page() {

    const [getProducts] = useLazyGetProductsToManageQuery()
    const [products, setProducts] = useState<Product[]>()
    const [render, setRender] = useState(0)

    const loadItems = useCallback(async (input: PaginationInput) => {
        const products = await getProducts(input)
        setProducts(products.data?.items as Product[])
        initialize(products.data?.count as number)

    }, [getProducts])


    useEffect(() => {
        loadItems(defaultPaginationInput)
    }, [getProducts, render])

    const [deleteProduct] = useDeleteProductMutation();
    const dispatch = useAppDispatch()
    const [cloneEvent] = useCloneEventMutation()

    const deleteProductHandler = async (e: any, id: string) => {
        e.preventDefault()
        await deleteProduct(id)
        dispatch(addSuccess("Product deleted"))
    }

    const cloneProductHandler = async (e: any, productId: string) => {
        e.preventDefault()
        try {
            await cloneEvent(productId).unwrap()
            toast.success('Event cloned', toastOptions);
            setRender(r => r + 1)
        } catch (e: any) {
            dispatch(addError(e.data.error))
            window.scrollTo(0, 0)
        }
    }

    const {pageCount, initialize, handlePageChange} = usePagination({loadItems})

    if (!products) return <div>Loading...</div>
    return <>
        <Head>
            <title>Manage Events</title>
        </Head>
        <ToastContainer/>
        <TableActionHeader title={"Manage Events"}
                           description={"A list of all events that you have access to."}
                           linkHref={"/admin/events/create"} linkText={"Add Event"}/>
        {products.length !== 0 ? <><TableWrapper>
                            <thead className="bg-gray-50">
                <tr>
                    <th></th>
                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">Title</th>
                    <TableColumn hideOnMobile={true} heading={true}>Orders</TableColumn>
                    <TableColumn hideOnMobile={true} heading={true}>Tickets</TableColumn>
                    <TableColumn hideOnMobile={true} heading={true}>Promo Codes</TableColumn>
                    <TableColumn heading={true}>Analytics</TableColumn>
                    <TableColumn heading={true}>Clone</TableColumn>
                    <TableColumn heading={true}>Send Email</TableColumn>
                    <TableColumn heading={true}>Purchase Invites</TableColumn>
                    <TableColumn heading={true}>Reviews</TableColumn>
                    <TableColumn heading={true}>Scan Tickets</TableColumn>
                    <TableColumn heading={true}>Delete</TableColumn>
                </tr>
                </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                {products.map( (p) => (
                <tr key={p.id}>
                    <td className="py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                        <div className="flex items-center space-x-3">
                            <div className="avatar">
                                <div className="mask mask-squircle w-12 h-12">
                                    {p.thumbnail && <Image src={p.thumbnail} alt={p.title} width={75} height={75}/>}
                                </div>
                            </div>
                        </div>
                    </td>
                    <td className="py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                        <TableLink href={`/admin/events/${p.id}/edit`}>{p.title}</TableLink>
                        <dl className="font-normal lg:hidden flex gap-x-6">
                            <dt className="sr-only">Title</dt>
                            <dd className="mt-1 truncate  sm:hidden">
                                <TableLink href={`/admin/events/${p.id}/orders`}>
                                    {p.variants.map(v => (v as ProductVariant).orderCount as number).reduce((partialSum, a) => partialSum + a, 0)} Orders</TableLink>
                            </dd>
                            <dt className="sr-only sm:hidden">Email</dt>
                            <dd className="mt-1 truncate sm:hidden">
                                <TableLink href={`/admin/events/${p.id}/tickets`}>
                                    {p.variants.map(v => (v as ProductVariant).ticketsSoldCount as number).reduce((partialSum, a) => partialSum + a, 0)} Tickets</TableLink>
                            </dd>
                            <dd className="mt-1 truncate sm:hidden">
                                <TableLink href={`/admin/events/${p.id}/discounts`}>Promo Codes</TableLink>
                            </dd>
                        </dl>
                    </td>
                    <TableColumn hideOnMobile={true}>
                        <TableLink href={`/admin/events/${p.id}/orders`}>
                            {p.variants.map(v => (v as ProductVariant).orderCount as number).reduce((partialSum, a) => partialSum + a, 0)} Orders</TableLink>
                    </TableColumn>
                    <TableColumn hideOnMobile={true}>
                        <TableLink href={`/admin/events/${p.id}/tickets`}>
                            {p.variants.map(v => (v as ProductVariant).ticketsSoldCount as number).reduce((partialSum, a) => partialSum + a, 0)} Tickets</TableLink>
                    </TableColumn>
                    <TableColumn hideOnMobile={true}>
                        <TableLink href={`/admin/events/${p.id}/discounts`}>Promo Codes</TableLink>
                    </TableColumn>
                    <TableColumn>
                        <TableLink href={`/admin/events/${p.id}/analytics`}>Analytics</TableLink>
                    </TableColumn>
                    <TableColumn>
                        <TableLink href={"#"} onClick={(e: any) => cloneProductHandler(e, p.id)}>Clone</TableLink>
                    </TableColumn>
                    <TableColumn>
                        <TableLink href={`/admin/events/${p.id}/email`}>Send Email</TableLink>
                    </TableColumn>
                    <TableColumn>
                        <TableLink href={`/admin/events/${p.id}/draft-orders`}>Purchase Invites</TableLink>
                    </TableColumn>
                    <TableColumn>
                        <TableLink href={`/admin/events/${p.id}/reviews`}>Reviews</TableLink>
                    </TableColumn>
                    <TableColumn>
                        <TableLink href={`/admin/events/${p.id}/scan`}>Scan Tickets</TableLink>
                    </TableColumn>
                    <TableColumn>
                        <TableLink href={"#"} onClick={(e: any) => deleteProductHandler(e, p.id)}>Delete</TableLink>
                    </TableColumn>
                </tr>
                ))}
                </tbody>
        </TableWrapper>
        <ReactPaginate
            onPageChange={handlePageChange}
            pageRangeDisplayed={5}
            pageCount={pageCount}
        /></> : <EmptyListState list={products} message={"No events found."}/>}

    </>
}
