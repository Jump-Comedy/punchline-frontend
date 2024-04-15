"use client";
import React, { useState } from "react";
import { formatMoneyAmount } from "../utils/price";
import { MoneyAmount } from "@medusajs/medusa";
import StockIndicator from "./stock-indicator";
import { isProductInStock } from "../utils/cart";
import { EventDisplayMode, ProductsByRegion } from "../models/models";
import { CityName } from "./city-name";
import Image from "next/image";
import {
  createSelectItemPayload,
  sendGaEvent,
} from "../utils/google-analytics";
import { useRegionalProducts } from "../hooks/use-regional-products";
import Link from "next/link";
import {
  consolidatedShowtimes,
  firstVariant,
} from "../utils/event-display-helpers";
import SearchBox from "./search-box";
import CalendarEvents from "./calendar-events";
import { convertProductsToCalendarEvents } from "../utils/convert-products-to-calendar-events";
import { isMobile } from "react-device-detect";

type EventListProps = {
  productsByRegion: ProductsByRegion[];
  showPast?: boolean;
  id?: string;
  name?: string;
  showEventDisplayOptions?: boolean;
  eventDisplayMode?: EventDisplayMode;
};
export function EventList({
  productsByRegion,
  showPast = false,
  id,
  name,
  eventDisplayMode,
  showEventDisplayOptions,
}: EventListProps) {
  const products = useRegionalProducts(productsByRegion);
  const [displayMode, setDisplayMode] = useState(
    eventDisplayMode ? eventDisplayMode : EventDisplayMode.LIST,
  );
  if (!products) return <div>Loading...</div>;
  return (
    <div className={"flex flex-col"}>
      {showEventDisplayOptions && (
        <div className={"flex w-full place-content-center my-4"}>
          <div className="join join-vertical lg:join-horizontal">
            <button
              type="button"
              onClick={() => setDisplayMode(EventDisplayMode.LIST)}
              className={`btn btn-sm hover:bg-black ${displayMode === EventDisplayMode.LIST ? "bg-jump" : "bg-gray-400"} text-white join-item`}
            >
              View Images
            </button>
            <button
              type="button"
              onClick={() => setDisplayMode(EventDisplayMode.CALENDAR)}
              className={`btn btn-sm hover:bg-black ${displayMode === EventDisplayMode.CALENDAR ? "bg-jump" : "bg-gray-400"} text-white join-item`}
            >
              View Calendar
            </button>
          </div>
        </div>
      )}
      {id === "home-page-event-list" && (
        <div className={"mb-4"}>
          <SearchBox indexes={["products"]} />
        </div>
      )}
      {displayMode === EventDisplayMode.CALENDAR && (
        <CalendarEvents
          events={convertProductsToCalendarEvents(products, isMobile)}
          constructOnSelectUrl={(e) => `/e/${e.handle}`}
        />
      )}
      {displayMode === EventDisplayMode.LIST && (
        <div className="grid grid-cols-2 gap-y-4 gap-x-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4 lg:gap-x-8">
          {products.length !== 0 &&
            products.map((product, index) => (
              <React.Fragment key={product.id}>
                {(showPast
                  ? product.inactiveVariants.length !== 0
                  : product.activeVariants.length !== 0) && (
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
                        <Link
                          href={`/e/${product.handle}`}
                          onClick={(e) =>
                            sendGaEvent(
                              "select_item",
                              createSelectItemPayload(product, id, name),
                            )
                          }
                        >
                          <span
                            aria-hidden="true"
                            className="absolute inset-0"
                          />
                          {product.title}
                        </Link>
                      </h3>
                      <div className="flex-1 flex flex-col justify-end">
                        {consolidatedShowtimes(product, showPast).map((v) => (
                          <p
                            key={v}
                            className="text-xs md:text-sm italic text-gray-500"
                          >
                            {v}
                          </p>
                        ))}
                        <p className="text-base font-medium text-gray-900">
                          {formatMoneyAmount(
                            firstVariant(
                              showPast
                                ? product.inactiveVariants
                                : product.activeVariants,
                            )?.prices[0] as MoneyAmount,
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
      )}
    </div>
  );
}
