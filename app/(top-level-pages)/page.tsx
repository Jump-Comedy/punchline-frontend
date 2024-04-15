import React, { Suspense } from "react";
import { EventList } from "../../components/event-list";
import { Metadata } from "next";
import { getAllProductsByRegion } from "../../utils/get-products-by-region";
import Fallback from "../../components/fallback";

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

export default async function Page() {
  const productsByRegion = await getAllProductsByRegion();
  return (
    <Suspense fallback={<Fallback />}>
      <EventList
        id={"home-page-event-list"}
        name={"Home Page Event List"}
        productsByRegion={productsByRegion}
      />
    </Suspense>
  );
}
