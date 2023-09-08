"use client"
import {Product, ProductsByRegion} from "../models/models";
import {useRegionalProducts} from "../hooks/use-regional-products";
import * as React from "react";
import {useEffect, useState} from "react";
import {consolidatedShowtimes, formatAvailableDate, isAvailableForSale} from "../utils/event-display-helpers";
import Link from "next/link";
import Script from "next/script";

export default function EmbeddedCompactList({productsByRegion}: {productsByRegion: ProductsByRegion[]}) {

    const products = useRegionalProducts(productsByRegion) as Product[]
    const [activeProducts, setActiveProducts] = useState<Product[]>([])

    useEffect(() => {
        if ( (!products || products.length === 0)) return
        const activeProducts = products.filter(p => p.activeVariants.length !== 0)
        setActiveProducts(activeProducts)
    }, [products])
    return <div>
        <Script src={'https://cdnjs.cloudflare.com/ajax/libs/iframe-resizer/4.3.6/iframeResizer.contentWindow.js'} strategy={"afterInteractive"}/>
        <div className={`m-auto max-w-4xl flex flex-col gap-y-6 my-2`}>
            {activeProducts.map(p => <div className={"flex flex-col gap-y-1"} key={p.id}>
                <div className={"flex justify-between items-center"}>
                    <div className={"flex flex-col gap-y-0.5"}>
                        <div>
                            {consolidatedShowtimes(p, false).map(v => (
                                <span key={v} className="text-sm font-bold uppercase text-snowedin">{v}</span>
                            ))}
                        </div>
                        <div className={"text-lg font-bold text-snowedin"}>
                            {p.venueArrangement.venue.name}
                        </div>
                        <div className={"text-gray-500"}>
                            {p.activeVariants.length && <span className={"text-gray-500"}>w/</span>}
                            {p.activeVariants[0].variantParticipants.map( ({participant: p}, index,list) =>
                                <div key={p.id} className={"flex gap-x-2"}>
                                    <Link  className="text-gray-500 font-medium" href={`/${p.slug}`}>{p.name}</Link>{index !== list.length - 1 && ', '}
                                </div>
                            )}
                        </div>
                        <div className={"text-lg text-snowedin font-bold"}>
                            {p.venueArrangement.venue.city.name}, {p.venueArrangement.venue.province}
                        </div>

                    </div>
                    <div>
                        {isAvailableForSale(p) && p.externalOrderUrl && <Link href={p.externalOrderUrl} className={"hover:bg-snowedin hover:text-white font-bold border border-snowedin p-2"}>Buy Tickets</Link>}
                        {isAvailableForSale(p) && !p.externalOrderUrl && <Link href={`/e/${p.handle}`} className={"hover:bg-snowedin hover:text-white font-bold border border-snowedin p-2"}>Buy Tickets</Link>}
                        {!isAvailableForSale(p) && p.availableAt && <button className={"font-bold border border-snowedin p-2"}><>Available on {formatAvailableDate(p)}</></button>}

                    </div>
                </div>
                <div className={"divider"}></div>
            </div>)}
        </div>
    </div>

}