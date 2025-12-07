import { headers } from "next/headers";
import React from "react";
import { Product } from "@models/models";
import { Metadata } from "next";
import SearchBox from "@components/search-box";
import EventThumbnailList from "@components/event-thumbnail-list";

export default async function Page() {
  const ip = (await headers()).get("x-forwarded-for");
  const products = await getData(ip as string);

  return (
    <>
      <div className={"mb-4"}>
        <SearchBox indexes={["products"]} />
      </div>
      <EventThumbnailList products={products} />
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
