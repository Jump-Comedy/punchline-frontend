"use client"
import {
    useCloneEventMutation,
    useDeleteProductMutation,
    useLazyGetProductQuery,
    useLazyGetProductsToManageQuery
} from "../store/apiSlice";
import {useAppDispatch} from "../store/store";
import {addError, addSuccess} from "../store/messages-slice";
import * as React from "react";
import {useCallback, useEffect, useState} from "react";
import Image from "next/image";
import {EventListFilterTypes, Product, ProductVariant} from "../models/models";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../utils/toast-options";
import TableColumn from "./tables/table-column";
import TableLink from "./tables/table-link";
import TableWrapper from "./tables/table-wrapper";
import {defaultPaginationInput, PaginationInput, usePagination} from "../hooks/pagination";
import ReactPaginate from "react-paginate";
import EmptyListState from "./empty-list-state";
import {getCondensedShowtimes} from "./variant-info";
import {makeSlugUrl} from "../utils/slug";
import {selectAccount} from "../store/account-slice";
import {useSelector} from "react-redux";
import {formatDate} from "../utils/date";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {scrollToTop} from "../utils/scroll-to-top";
import {EventFilterTabs} from "./events-filter-tab";
import {PageNameNew} from "./page-name-new";
import {FaSearch} from "react-icons/fa";
import SearchBox from "./search-box";
import {FaX} from "react-icons/fa6";

const md5 = require('md5')

function getCampaignLink(productId: string, campaignId: string, status: string) {
    if (!status || status === 'scheduled') {
        return `/admin/events/${productId}/promote?campaignId=${campaignId}`
    } else if (status === 'sent') {
        return `/admin/events/${productId}/promote/${campaignId}/finished`
    } else {
        return ''
    }
}

export default function AdminEventList({filterType}: {filterType: EventListFilterTypes}) {

    const [getProduct] =  useLazyGetProductQuery()
    const [getProducts] = useLazyGetProductsToManageQuery()
    const [products, setProducts] = useState<Product[]>()
    const [render, setRender] = useState(0)
    const dispatch = useAppDispatch()
    const account = useSelector(selectAccount)
    const [product, setProduct] = useState<Product>()
    const [showCampaignsModal, setShowCampaignsModal] = useState(false)
    const router = useRouter()
    const [showSearchBox, setShowSearchBox] = useState(false)

    useEffect(()=>{
        scrollToTop()
    }, [products])

    const loadItems = useCallback(async (input: PaginationInput) => {
        if (!account) return
        const products = await getProducts({...input, filterType, accountId: account ? account.id : ''})
        setProducts(products.data?.items as Product[])
        initialize(products.data?.count as number)

    }, [getProducts, account, filterType])


    useEffect(() => {
        if (!account) return
        loadItems(defaultPaginationInput)
    }, [getProducts, render, account, loadItems])

    const [deleteProduct] = useDeleteProductMutation();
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

    const promoteHandler = async (e: any, productId: string) => {
        e.preventDefault()
        try {
            const product = await getProduct(productId).unwrap()
            if (product.campaigns.length > 0) {
                setProduct(product)
                setShowCampaignsModal(true)
            } else {
                router.push(`/admin/events/${productId}/promote`)
            }
        } catch (e: any) {
            dispatch(addError(e.data.error))
        }
    }

    const {pageCount, initialize, handlePageChange} = usePagination({loadItems})

    if (!products) return <div>Loading...</div>

    function getMoreDropDown(p: Product, options: {skipStyling: boolean}) {
        return <div className={`dropdown dropdown-end`}>
            <label tabIndex={0} className={`${options.skipStyling ? '' : 'btn btn-ghost btn-sm m-1'}`}>More</label>
            <ul tabIndex={0} className="dropdown-content z-[1000] menu p-2 shadow bg-base-200 rounded-box w-64">
                <li>
                    <TableLink href={"#"} onClick={(e: any) => {
                        e.preventDefault();
                        navigator.clipboard.writeText(makeSlugUrl(`e/${p.handle}`));
                        toast.success("Copied URL!", toastOptions)
                    }
                    }>Copy Event URL</TableLink>
                </li>
                <li>
                    <TableLink href={`/admin/events/${p.id}/sales-summary`}>Sales Summary</TableLink>
                </li>
                <li>
                    <TableLink href={`/admin/events/${p.id}/discounts`}>Promo Codes</TableLink>
                </li>
                <li>
                    <TableLink href={`/admin/events/${p.id}/reviews`}>Reviews</TableLink>
                </li>
                <li>
                    <TableLink href={`/admin/events/${p.id}/content-blocks`}>Cards</TableLink>
                </li>
                <li>
                    <TableLink href={`/admin/events/${p.id}/email`}>Send Email</TableLink>
                </li>
                <li>
                    <TableLink href={`/admin/events/${p.id}/draft-orders`}>Comp Tickets</TableLink>
                </li>
                {p.gigSheetTemplates.length !== 0 && <li>
                    <TableLink
                        href={`/admin/events/${p.id}/gig-sheets?${p.gigSheetTemplates.map(t => `templateId=${t.id}`).join("&")}`}>Gig
                        Sheets</TableLink>
                </li>}
                <li>
                    <TableLink onClick={(e: any) => promoteHandler(e, p.id)} href={`#`}>Create Email
                        Campaign</TableLink>
                </li>
                <li>
                    <TableLink href={`/admin/events/${p.id}/notifications`}>Notifications</TableLink>
                </li>
                <li>
                    <TableLink href={`/admin/events/${p.id}/refund`}>Mass Refund</TableLink>
                </li>
                <li>
                    <TableLink href={`/admin/events/${p.id}/scan`}>Scan Tickets</TableLink>
                </li>
                <li>
                    <TableLink href={`/admin/events/${p.id}/referrers`}>Traffic Sources</TableLink>
                </li>
                <li>
                    <TableLink href={`/admin/events/${p.id}/charts`}>Charts</TableLink>
                </li>
                <li>
                    <TableLink href={"#"} onClick={(e: any) => cloneProductHandler(e, p.id)}>Clone</TableLink>
                </li>
                <li>
                    <TableLink href={"#"} onClick={(e: any) => deleteProductHandler(e, p.id)}>Delete</TableLink>
                </li>
            </ul>
        </div>;
    }

    if (!account) return <div>Loading...</div>
    return <>
        <ToastContainer/>
            <PageNameNew title={"Manage Events"}>
                <div className={"flex gap-x-4 items-center"}>
                    <div>
                        {!showSearchBox &&  <button onClick={() => setShowSearchBox(true)} className={"btn btn-sm sm:btn-md"}><span className={"hidden sm:block"}>Search</span> <FaSearch className={"w-4 h-4 text-gray-500"}/></button>}
                        {showSearchBox &&
                        <div className={"flex gap-x-2 items-center hover:cursor-pointer"}>
                            <div onClick={() => setShowSearchBox(false)}><FaX /></div>
                            <div><SearchBox getSelectableUrl={ (result: any) => {
                                return `/admin/events/${result.id}/edit`
                            }} indexes={["products-admin"]} matchingStrategy={"all"} staticKeywords={[md5(account.id)]}/></div>
                        </div>
                        }
                    </div>
                    {!showSearchBox && <div>
                        <Link href={"/admin/events/create"} className={"btn btn-primary btn-sm sm:btn-md"}>Create Event</Link>
                    </div>}
                </div>
            </PageNameNew>

        <EventFilterTabs activeId={filterType}/>




        {products.length !== 0 ? <>
            <div className={"hidden md:block"}><TableWrapper>
                            <thead className="bg-gray-50">
                <tr>
                    <th></th>
                    <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">Title</th>
                    <TableColumn heading={true} hideOnMobile={true}>Orders</TableColumn>
                    <TableColumn heading={true} hideOnMobile={true}>Tickets</TableColumn>
                    <TableColumn heading={true}>More</TableColumn>
                    <TableColumn heading={true}>City</TableColumn>
                </tr>
                </thead>
                            <tbody className="divide-y divide-gray-200 bg-white">
                {products.map( (p) => (
                <tr key={p.id} className={"overflow-visible"}>
                    <td className="py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                        <div className="flex items-center space-x-3">
                            <div className="avatar">
                                <div className="mask mask-squircle w-14 h-14">
                                    {p.thumbnail && <Image src={p.thumbnail} alt={p.title} width={100} height={100}/>}
                                </div>
                            </div>
                        </div>
                    </td>
                    <td className="py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">

                        <div className={"flex flex-col"}>
                            <TableLink href={`/admin/events/${p.id}/edit`}><span
                                className={"text-lg lg:text-xl"}>{p.title}</span></TableLink>
                            <span className={"text-gray-500 font-normal text-xs"}>{getCondensedShowtimes(p)}</span>
                        </div>
                    </td>
                    <TableColumn hideOnMobile={true} classnames={'whitespace-nowrap'}>
                        <TableLink href={`/admin/events/${p.id}/orders`}>
                            {p.variants.map(v => (v as ProductVariant).orderCount as number).reduce((partialSum, a) => partialSum + a, 0)} Orders</TableLink>
                    </TableColumn>
                    <TableColumn hideOnMobile={true} classnames={'whitespace-nowrap'}>
                        <TableLink href={`/admin/events/${p.id}/tickets`}>
                            {p.variants.map(v => (v as ProductVariant).ticketsSoldCount as number).reduce((partialSum, a) => partialSum + a, 0)} Tickets</TableLink>
                    </TableColumn>
                    <TableColumn>
                        {getMoreDropDown(p, {skipStyling: false})}
                    </TableColumn>
                    <TableColumn>
                        <span
                            className={"text-gray-500 font-normal"}>{p.venueArrangement.venue.city.name}, {p.venueArrangement.venue.province}</span>
                    </TableColumn>
                </tr>
                ))}
                </tbody>
            </TableWrapper></div>
            <div className={"md:hidden flex flex-col"}>
                {products.map( (p) => (<div key={`${p.id}-xs`} className={"flex flex-col"}>
                    <div className={"flex"}>
                        <div className="avatar">
                            <div className="w-24 rounded">
                                {p.thumbnail && <Image src={p.thumbnail} alt={p.title} width={100} height={100}/>}
                            </div>
                        </div>
                        <div className={"flex flex-col p-2 gap-2"}>
                            <div>
                                <Link className={"text-blue-700 text-sm font-bold"} href={`/admin/events/${p.id}/edit`}>{p.title}</Link>
                            </div>
                            <div className={"text-xs text-gray-500"}>
                                {getCondensedShowtimes(p)}
                            </div>
                            <div className={"flex gap-x-1"}>
                                <div className={"btn btn-xs"}>
                                    <Link href={`/admin/events/${p.id}/orders`}>
                                        {p.variants.map(v => (v as ProductVariant).orderCount as number).reduce((partialSum, a) => partialSum + a, 0)} Orders</Link>
                                </div>
                                <div className={"btn btn-xs"}>
                                    <Link href={`/admin/events/${p.id}/tickets`}>
                                        {p.variants.map(v => (v as ProductVariant).ticketsSoldCount as number).reduce((partialSum, a) => partialSum + a, 0)} Tickets</Link>
                                </div>
                                <div className={"btn btn-xs"}>
                                    <Link href={`/admin/events/${p.id}/sales-summary`}>
                                        Sales</Link>
                                </div>
                                <div className={"btn btn-xs"}>
                                    {getMoreDropDown(p, {skipStyling: true})}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={"divider my-0.5"}/>
                </div>))}
            </div>
        <ReactPaginate
            onPageChange={handlePageChange}
            pageRangeDisplayed={5}
            pageCount={pageCount}
        /></> : <EmptyListState list={products} message={"No events found."}/>}


        <dialog className={`modal ${showCampaignsModal ? 'modal-open' : ''}`}>
            <div className="modal-box w-full max-w-xl">
                <div className={"flex items-center"}>
                    <p className="py-4 grow">Select a campaign to manage.</p>
                    <div className={"grow flex gap-x-4"}>
                        <button onClick={() => setShowCampaignsModal(false)} className="btn btn-sm">Close</button>
                        <Link href={`/admin/events/${product?.id}/promote`} className="btn-sm btn btn-primary">Create New</Link>
                    </div>
                </div>
                <TableWrapper>
                    <thead className="bg-gray-50">
                        <TableColumn heading={true}>Created</TableColumn>
                        <TableColumn heading={true}>Updated</TableColumn>
                        <TableColumn heading={true}>Status</TableColumn>
                        <TableColumn heading={true}>View</TableColumn>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">

                    {product && product.campaigns.map(c => <tr key={c.id}>
                        <TableColumn>
                            {formatDate(c.created_at)}
                        </TableColumn>
                        <TableColumn>
                            {formatDate(c.updated_at)}
                        </TableColumn>
                        <TableColumn>
                            {c.status ? c.status : 'draft'}
                        </TableColumn>
                        <TableColumn>
                            <TableLink href={getCampaignLink(product?.id, c.id, c.status)}>View</TableLink>
                        </TableColumn>
                    </tr>)}
                    </tbody>
                </TableWrapper>
            </div>
        </dialog>
    </>
}
