"use client";
import { Product, ProductsByRegion } from "../models/models";
import { useRegionalProducts } from "../hooks/use-regional-products";
import * as React from "react";
import { useEffect, useState } from "react";
import Image from "next/image";
import { consolidatedShowtimes } from "../utils/event-display-helpers";
import { VenueAddress } from "./venue-address";
import Link from "next/link";
import {
  FacebookShareButton,
  LinkedinShareButton,
  TwitterShareButton,
} from "react-share";
import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";
import Script from "next/script";

export default function EmbeddedProductList({
  productsByRegion,
}: {
  productsByRegion: ProductsByRegion[];
}) {
  const theme = {
    background: "#FBD515",
  };
  const products = useRegionalProducts(productsByRegion) as Product[];
  const [activeProducts, setActiveProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!products || products.length === 0) return;
    const activeProducts = products.filter(
      (p) => p.activeVariants.length !== 0,
    );
    setActiveProducts(activeProducts);
  }, [products]);
  return (
    <div className={"bg-secondary"}>
      <Script
        src={
          "https://cdnjs.cloudflare.com/ajax/libs/iframe-resizer/4.3.6/iframeResizer.contentWindow.js"
        }
        strategy={"afterInteractive"}
      />
      <div className={`m-auto max-w-4xl flex flex-col gap-y-6`}>
        {activeProducts.map((p) => (
          <div
            key={p.id}
            className={`border bg-primary border-white grid grid-cols-1 sm:grid-cols-2`}
          >
            <div className={"flex flex-grow place-content-center"}>
              <Image
                className={
                  "w-2/3 pt-4 sm:pt-0 sm:w-full hover:scale-105 hover:transform hover:transition hover:duration-1000 blur:scale-100 blur:transform blur:transition duration-1000"
                }
                src={p.thumbnail as string}
                alt={p.title}
                width={500}
                height={500}
              />
            </div>
            <div className={"grid grid-cols-1 place-content-center p-6"}>
              <div className={"flex gap-4 flex-col text-center"}>
                <div className={"text-3xl font-bold"}>{p.title}</div>
                <div className={"flex gap-2 flex-wrap"}>
                  {consolidatedShowtimes(p, false).map((v) => (
                    <span
                      key={v}
                      className="rounded text-white p-2 my-4 border-none bg-secondary"
                    >
                      {v}
                    </span>
                  ))}
                </div>
                <div>
                  <div className={"uppercase font-bold text-lg"}>
                    {p.venueArrangement.venue.name}
                  </div>
                  <VenueAddress
                    condensed={true}
                    venue={p.venueArrangement.venue}
                  />
                </div>
                <div>
                  <Link
                    target={"_top"}
                    href={`https://www.jumpcomedy.com/e/${p.handle}`}
                    className={
                      "btn font-bold border-none text-white hover:text-gray-100  rounded-3xl hover:bg-accent hover:text-white bg-accent"
                    }
                  >
                    Get Tickets
                  </Link>
                </div>
                <div className={"w-40 m-auto"}>
                  <div className={"grid grid-cols-3 gap-4 text-center"}>
                    <div>
                      <FacebookShareButton
                        url={`https://www.jumpcomedy.com/e/${p.handle}`}
                      >
                        <FaFacebook className={"text-2xl"} />
                      </FacebookShareButton>
                    </div>
                    <div>
                      <TwitterShareButton
                        url={`https://www.jumpcomedy.com/e/${p.handle}`}
                      >
                        <FaTwitter className={"text-2xl"} />
                      </TwitterShareButton>
                    </div>
                    <div>
                      <LinkedinShareButton
                        url={`https://www.jumpcomedy.com/e/${p.handle}`}
                      >
                        <FaLinkedin className={"text-2xl"} />
                      </LinkedinShareButton>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
