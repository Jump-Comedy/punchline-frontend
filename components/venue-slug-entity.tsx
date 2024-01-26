import * as React from "react";
import {EventDisplayMode, ProductsByRegion, Venue as VenueObject} from "../models/models";
import {FollowVenueButton} from "./follow-venue-button";
import {VenueAddress} from "./venue-address";
import {EventListWithTabs} from "./event-list-with-tabs";
import Image from 'next/image'
import AnalyticsCodeSnippet from "./analytics-code";

type VenueSlugEntityProps = {
    venue: VenueObject
    productsByRegion: ProductsByRegion[]
}

export default function VenueSlugEntity({venue, productsByRegion}: VenueSlugEntityProps) {


    return <>
        <div className="flex flex-wrap justify-evenly border-gray-200 bordered border-2 p-4 rounded-xl">
            <div className={"h-full align-middle inline-block m-auto text-center"}>
                <div className={"font-bold text-3xl"}>{venue.name}</div>
                <div className={"m-1"}><VenueAddress condensed={true} venue={venue}/></div>
                <FollowVenueButton venue={venue}/>
            </div>
            <figure>
                <Image src={venue.thumbnail} alt={venue.name} className="rounded-xl" width={300} height={300} />
            </figure>
        </div>
        <div className={"mt-8"}>
            <EventListWithTabs eventDisplayMode={venue.eventDisplayMode ? venue.eventDisplayMode : EventDisplayMode.LIST} showEventDisplayOptions={true} id={"venue-event-list"} name={`${venue.name} Event List`} productsByRegion={productsByRegion}/>
        </div>
        <AnalyticsCodeSnippet entity={venue}/>
    </>
}
