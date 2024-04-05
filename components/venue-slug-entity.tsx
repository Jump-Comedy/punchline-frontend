import * as React from "react";
import {
  EventDisplayMode,
  ProductsByRegion,
  Venue as VenueObject,
} from "../models/models";
import { FollowVenueButton } from "./follow-venue-button";
import { VenueAddress } from "./venue-address";
import { EventListWithTabs } from "./event-list-with-tabs";
import Image from "next/image";
import AnalyticsCodeSnippet from "./analytics-code";

type VenueSlugEntityProps = {
  venue: VenueObject;
  productsByRegion: ProductsByRegion[];
};

export default function VenueSlugEntity({
  venue,
  productsByRegion,
}: VenueSlugEntityProps) {
  return (
    <>
      <div className="flex gap-6 flex-wrap flex-col md:flex-row justify-between items-center border-gray-200 bordered border-2 p-4 rounded-xl">
        <div className={"flex flex-col md:flex-row items-center gap-6"}>
          <figure>
            <Image
              src={venue.thumbnail}
              alt={venue.name}
              className="rounded-xl"
              width={150}
              height={150}
            />
          </figure>
          <div className={"h-full text-center"}>
            <div className={"font-bold text-2xl"}>{venue.name}</div>
            <div className={"m-1"}>
              <VenueAddress condensed={true} venue={venue} />
            </div>
          </div>
        </div>
        <div className={"flex"}>
          <FollowVenueButton venue={venue} />
        </div>
      </div>
      <div className={"mt-8"}>
        <EventListWithTabs
          eventDisplayMode={
            venue.eventDisplayMode
              ? venue.eventDisplayMode
              : EventDisplayMode.LIST
          }
          showEventDisplayOptions={true}
          id={"venue-event-list"}
          name={`${venue.name} Event List`}
          productsByRegion={productsByRegion}
        />
      </div>
      <AnalyticsCodeSnippet entity={venue} />
    </>
  );
}
