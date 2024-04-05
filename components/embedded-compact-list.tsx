"use client";
import { Product, ProductsByRegion } from "../models/models";
import { useRegionalProducts } from "../hooks/use-regional-products";
import * as React from "react";
import { useEffect, useState } from "react";
import {
  consolidatedShowtimes,
  formatAvailableDate,
  isAvailableForSale,
} from "../utils/event-display-helpers";
import Link from "next/link";
import Script from "next/script";

export default function EmbeddedCompactList({
  productsByRegion,
}: {
  productsByRegion: ProductsByRegion[];
}) {
  const products = useRegionalProducts(productsByRegion, false) as Product[];
  const [activeProducts, setActiveProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!products || products.length === 0) return;
    const activeProducts = products.filter(
      (p) => p.activeVariants.length !== 0,
    );
    setActiveProducts(activeProducts);
  }, [products]);
  return (
    <div>
      <Script
        src={
          "https://cdnjs.cloudflare.com/ajax/libs/iframe-resizer/4.3.6/iframeResizer.contentWindow.js"
        }
        strategy={"afterInteractive"}
      />
      <div className={`m-auto max-w-4xl flex flex-col gap-y-6 my-2`}>
        {activeProducts.map((p) => (
          <div className={"flex flex-col gap-y-1"} key={p.id}>
            <div
              className={
                "flex flex-col p-2 md:flex-row justify-between items-center"
              }
            >
              <div
                className={"flex flex-col gap-y-0.5 text-center md:text-left"}
              >
                <div>
                  {consolidatedShowtimes(p, false).map((v, index, list) => (
                    <span
                      key={v}
                      className="text-sm font-bold uppercase text-black"
                    >
                      {v}
                      {index !== list.length - 1 && <span>,</span>}
                    </span>
                  ))}
                </div>
                <div className={"text-lg font-bold text-black"}>{p.title}</div>
                <div
                  className={
                    "text-gray-500 flex place-content-center md:place-content-start gap-x-2"
                  }
                >
                  {p.activeVariants[0].variantParticipants.map(
                    ({ participant: p }, index, list) => (
                      <Link
                        target={"_top"}
                        key={p.id}
                        className="text-gray-500 text-sm"
                        href={`/${p.slug}`}
                      >
                        {p.name}
                        {index !== list.length - 1 && <span>,</span>}
                      </Link>
                    ),
                  )}
                </div>
                <div className={"text-lg text-black font-bold"}>
                  {p.venueArrangement.venue.city.name},{" "}
                  {p.venueArrangement.venue.province}
                </div>
              </div>
              <div className={"p-2 md:p-0"}>
                {isAvailableForSale(p) && p.externalOrderUrl && (
                  <Link
                    target={"_top"}
                    href={p.externalOrderUrl}
                    className={
                      "hover:bg-black hover:text-white font-bold border border-black p-2"
                    }
                  >
                    Buy Tickets
                  </Link>
                )}
                {isAvailableForSale(p) && !p.externalOrderUrl && (
                  <Link
                    target={"_top"}
                    href={`/e/${p.handle}`}
                    className={
                      "hover:bg-black hover:text-white font-bold border border-black p-2"
                    }
                  >
                    Buy Tickets
                  </Link>
                )}
                {!isAvailableForSale(p) && p.availableAt && (
                  <button className={"font-bold border border-black p-2"}>
                    <>Available on {formatAvailableDate(p)}</>
                  </button>
                )}
              </div>
            </div>
            <div className={"divider"}></div>
          </div>
        ))}
      </div>
    </div>
  );
}
