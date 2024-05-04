import { headers } from "next/headers";
import React from "react";
import { CityName } from "@components/city-name";
import Image from "next/image";
import Link from "next/link";
import {
  consolidatedShowtimes,
  firstVariant,
} from "@utils/event-display-helpers";
import StockIndicator from "@components/stock-indicator";
import { isProductInStock } from "@utils/cart";
import { Product } from "@models/models";
import { formatMoneyAmount } from "@utils/price";
import { MoneyAmount } from "@medusajs/medusa";
import { Metadata } from "next";
import SearchBox from "@components/search-box";

export default async function Page() {
  const ip = headers().get("x-forwarded-for");
  const products = await getData(ip as string);

  return (
    <>
      <div className={"mb-4"}>
        <SearchBox indexes={["products"]} />
      </div>
      <div className="grid grid-cols-2 gap-y-4 gap-x-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-8">
        {products.length !== 0 &&
          products.map((product, index) => (
            <React.Fragment key={product.id}>
              {product.variants.length !== 0 && (
                <div className="group relative bg-white border border-gray-200 rounded-lg flex flex-col overflow-hidden">
                  {" "}
                  <CityName venue={product.venueArrangement.venue} />
                  <div className="bg-gray-200">
                    <Image
                      priority={index < 12}
                      src={product.thumbnail as string}
                      alt={product.title}
                      width={500}
                      height={500}
                    />
                  </div>
                  <div className="flex-1 p-4 space-y-2 flex flex-col">
                    <h3 className="text-sm font-medium text-gray-900">
                      <Link href={`/e/${product.handle}`}>
                        <span aria-hidden="true" className="absolute inset-0" />
                        {product.title}
                      </Link>
                    </h3>
                    <div className="flex-1 flex flex-col justify-end">
                      {consolidatedShowtimes(product, false).map((v) => (
                        <p
                          key={v}
                          className="text-xs md:text-sm italic text-gray-500"
                        >
                          {v}
                        </p>
                      ))}
                      <p className="text-base font-medium text-gray-900">
                        {formatMoneyAmount(
                          firstVariant(product.variants)
                            ?.prices[0] as MoneyAmount,
                        )}
                      </p>
                    </div>
                    <StockIndicator inStock={isProductInStock(product)} />
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        {products.length === 0 && <div>No events found.</div>}
      </div>
    </>
  );
}

async function getData(
  ip_address: string = "99.252.40.117",
): Promise<Product[]> {
  let lat, lon;
  try {
    const ipRes = await fetch(
      `https://pro.ip-api.com/json/${ip_address}?key=1F6fHO9M03mcW0O`,
    );
    const ipData = await ipRes.json();
    lat = ipData.lat;
    lon = ipData.lon;
  } catch (e: any) {
    // toronto
    lat = 43.6532;
    lon = 79.3832;
  }
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/store/events?latitude=${lat}&longitude=${lon}`,
  );
  return (await res.json()).data;
}

export const metadata: Metadata = {
  title:
    "Jump Comedy: Tickets, Campaign & Venue Management, Content Management and more",
  description:
    "Jump Comedy is a one-stop shop for comedy-goers, club owners and promoters.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  keywords: [
    "comedy",
    "shows",
    "canada",
    "vancouver",
    "toronto",
    "comedy shows",
  ],
  openGraph: {
    images: [
      {
        url: "https://i.imgur.com/VuRvaoH.png",
        href: "https://i.imgur.com/VuRvaoH.png",
      },
    ],
  },
};
