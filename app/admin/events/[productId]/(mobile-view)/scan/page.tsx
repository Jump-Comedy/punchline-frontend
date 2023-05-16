"use client";
import {
    useCheckInTicketMutation,
    useLazyGetProductQuery,
    useLazyGetProductVariantQuery,
    useLazyGetTicketsQuery
} from "../../../../../../store/apiSlice";
import * as React from "react";
import {useEffect, useRef, useState} from "react";
import {Product, Ticket} from "../../../../../../models/models";
import {toast, ToastContainer} from "react-toastify";
import structuredClone from '@ungap/structured-clone';
import {ProductVariant} from "@medusajs/medusa";
import Link from "next/link";
import {isProduct} from "../../../../../../guards/isProduct";
import {toastOptions} from "../../../../../../utils/toast-options";
import {getVariantShowtimeOnly} from "../../../../../../components/variant-info";
import {FaCheck, FaQrcode} from "react-icons/fa";
import {PageName} from "../../../../../../components/page-name";
import QrScanner from "qr-scanner";

export default function Page({params}: any){
    let qrScanner: QrScanner
    const [getTickets] = useLazyGetTicketsQuery()
    const [getProductVariant] = useLazyGetProductVariantQuery()
    const [tickets, setTickets] = useState<Ticket[]>([])
    const [variant, setVariant] = useState<ProductVariant>()
    const [originalTickets, setOriginalTickets] = useState<Ticket[]>([])
    const searchTermRef = useRef(null)
    const [showScanner, setShowScanner] = useState(false)
    const scannerRef = useRef(null);

    const [checkIn] = useCheckInTicketMutation();
    const [scannedTicketIds, setScannedTicketIds] = useState<Map<string, string>>(new Map())
    const [getProduct] = useLazyGetProductQuery()
    const [product, setProduct] = useState<Product>()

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
        setVariant((await getProductVariant(productVariantId)).data)
        const result = await getTickets(productVariantId)
        const tickets = result.data as Ticket[]
        setTickets(tickets)
        setOriginalTickets(tickets)
    }

    function replaceIndexOfTicketIdWithTicket(tickets: Ticket[], ticketId: string, ticket: Ticket) {
        const newTickets = structuredClone(tickets)
        const index = newTickets.findIndex((t: Ticket) => t.id === ticketId)
        newTickets[index] = ticket
        return newTickets
    }

    const checkInByTicketId = async (ticketId: string, fromScanner: boolean = false) => {
        if (!scannedTicketIds.has(ticketId)) {
            setScannedTicketIds((ticketIds) => {
                ticketIds.set(ticketId, "scanned")
                return ticketIds
            })
            try {
                const ticket = await checkIn(ticketId).unwrap()
                setTickets(tickets => replaceIndexOfTicketIdWithTicket(tickets, ticketId, ticket))
                setOriginalTickets(tickets => replaceIndexOfTicketIdWithTicket(tickets, ticketId, ticket))
                if (fromScanner) {
                    toast(<div className={"flex place-content-center h-screen w-screen items-center bg-green-600 text-center"}>
                            <FaCheck className={"text-9xl text-white"}/>
                        </div>,
                        {
                            position: "top-center",
                            autoClose: 200,
                            hideProgressBar: true,
                            progress: undefined,

                        });
                }

            } catch (e: any) {
                toast.error('Ticket not checked in!!! ' + e.toString(), toastOptions);
            }
        }
    }

    useEffect(() => {
        if (showScanner) {
            initializeScanner()
        } else {
            destroyScanner()
        }
    }, [showScanner])

    const destroyScanner = () => {
        if (qrScanner) {
            qrScanner.stop()
        }
    }
    const initializeScanner = () => {
        qrScanner = new QrScanner(
            scannerRef.current as any,
            async (result: any) => {
                await checkInByTicketId(result.data, true)
            },
            {
                onDecodeError: (result: any) => {
                    // ignore this
                },
                maxScansPerSecond: 3, highlightScanRegion: true, highlightCodeOutline: true},
        );
        qrScanner.start();
    }


    const searchTickets = (e: any) => {
        const term = e.target.value.trim()
        if (term === "") {
            setTickets(originalTickets)
            return
        }
        const searchTermLower = term.toLowerCase()
        const newTickets = originalTickets.filter(t =>
            t.order.display_id.toString().toLowerCase().includes(searchTermLower) ||
            t.order.customer?.first_name?.toString().toLowerCase().includes(searchTermLower) ||
            t.order.customer?.last_name?.toString().toLowerCase().includes(searchTermLower) ||
            t.order.email.toLowerCase().includes(searchTermLower) ||
            t.id.slice(-4).toLowerCase().includes(searchTermLower))
        setTickets(newTickets)
    }

    const clearSearchTerm = () => {
        setTickets(originalTickets)
        // @ts-ignore
        searchTermRef.current.value = ""
    }
    if (!product) return <div>Loading...</div>
    return <>
{/*
        <div className={"pl-6"}><button onClick={clearSearchTerm} className="btn btn-accent btn-info">Clear Search</button></div>
*/}

        <ToastContainer/>
        {variant && <div className={"scan-container"}>
            <div className={"grid grid-cols-1 p-4 bg-accent"}>
                <PageName title={product.title}/>
                <div className={"flex justify-between"}>
                <div className={"font-bold leading-7 text-gray-900 tracking-tight"}>
                    {getVariantShowtimeOnly(variant)}
                </div>
                    {product.variants.length > 1 && <div className={"inline-block align-baseline"}><Link className={"text-xs"} href={"#"} onClick={(e: any) => {e.preventDefault(); setVariant(undefined)}}>Change</Link></div>}

                </div>
            </div>
            <div className="grid grid-cols-5 gap-4 p-4">
                <div className={"col-span-4"}>
                    <input onChange={searchTickets} ref={searchTermRef} type="text" placeholder="Search by Order ID, Ticket Number or Email"
                           className="block w-full border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6"
                    />
                </div>
                <div>
                    <button onClick={() => setShowScanner(true)}><FaQrcode className={"text-4xl"}/></button>
                </div>
            </div>
            {showScanner && <div><video width="100%" height="100%" ref={scannerRef}></video>
                <button onClick={() => setShowScanner(false)} className={"max-w-full w-full bg-gray-200"}>Stop Scanner</button></div>}

        {tickets && tickets.length !== 0 && <div className="grid grid-cols-1 gap-6 p-4">
                        {tickets.map(t => (
                            <div key={t.id} className={"grid grid-cols-2 gap-1 justify-between p-2"}>
                                <div>
                                    <span className={"font-bold"}>{t.order.customer.first_name} {t.order.customer.last_name}</span> <br/>
                                    <span className={"text-sm text-gray-400"}>{t.order.email}</span>
                                </div>
                                <div className={"text-right"}>{t.status !== "checked" ?
                                    <button
                                        className="w-32 inline-flex items-center justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm"
                                        onClick={e => checkInByTicketId(t.id)}>Check In</button> :

                                    <button
                                        className="w-32 inline-flex items-center justify-center rounded-md border border-transparent bg-green-600 px-4 py-2 text-sm font-medium text-white shadow-sm"
                                        >Checked In</button>

                                }
                                </div>
                                <div  className={"col-span-2 text-sm text-gray-400 flex justify-between gap-4"}>
                                    <div className={"flex justify-between gap-4 text-sm"}>
                                        <div>Order: {t.order.display_id}</div>
                                        <div>Ticket: {t.id.slice(-4)}</div>
                                    </div>
                                </div>
                            </div>

                            ))}
            </div>}</div>}


        <div className={`modal ${variant ? '' : 'modal-open'}`}>
            <ul className="modal-box w-full h-full">
                <h3 className="font-bold text-lg text-center uppercase mb-2">Select a Show</h3>
                <p className="mt-1 text-sm text-gray-600 line-clamp-2 mb-16 text-center">{product.title}</p>
                <ul role="list" className="-my-5 divide-y divide-gray-200">{product.variants.map(v =>

                    <li key={v.id} className="py-5">
                        <div className="relative focus-within:ring-2 focus-within:ring-indigo-500 bg-gray-200  p-8">
                            <h3 className="text-2xl font-semibold text-gray-800 my-4">
                                <Link href="#" className="hover:underline focus:outline-none" onClick={(e: any) => {e.preventDefault(); loadVariant(v.id)}}>
                                    <span className="absolute inset-0" aria-hidden="true" />
                                    {getVariantShowtimeOnly(v)}
                                </Link>
                            </h3>
                            {v.title && <p className="mt-1 text-sm text-gray-600 line-clamp-2">{v.title}</p>}
                        </div>
                    </li>
                )}
                    </ul>
            </ul>
        </div>
            </>
}

