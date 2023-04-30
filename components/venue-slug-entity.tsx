import * as React from "react";
import {Product, Venue as VenueObject} from "../models/models";
import {EventList} from "./event-list";
import {FollowVenueButton} from "./follow-venue-button";
import {VenueAddress} from "./venue-address";
import {EventListWithTabs} from "./event-list-with-tabs";

type VenueSlugEntityProps = {
    venue: VenueObject
    products: Product[]
}

export default function VenueSlugEntity({venue, products}: VenueSlugEntityProps) {


    return <>
        <div className="card h-1/8 shadow-xl">
            <figure className={"w-auto max-h-96"}>
                <img src={venue.picture} alt={venue.name} className="rounded-xl" />
            </figure>
            <div className="card-body items-center text-center">
                <h1 className="card-title text-3xl">{venue.name}</h1>
                <VenueAddress condensed={true} venue={venue}/>
                <FollowVenueButton venue={venue}/>
            </div>
        </div>
        <div className={"mt-8"}>
            <EventListWithTabs id={"venue-event-list"} name={`${venue.name} Event List`} products={products}/>
        </div>
    </>
}