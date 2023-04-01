import * as React from "react";
import {Product, Venue as VenueObject} from "../models/models";
import {EventList} from "./event-list";
import {FollowVenueButton} from "./follow-venue-button";
import {VenueAddress} from "./venue-address";

type VenueSlugEntityProps = {
    venue: VenueObject
    products: Product[]
}

export default function VenueSlugEntity({venue, products}: VenueSlugEntityProps) {


    return <>
        <div className="card w-full h-3/5 xs:h-1/5 shadow-xl">
            <figure className={"h-96 xs:h-36 w-full"}>
                <img src={venue.picture} alt={venue.name} className="rounded-xl object-cover" />
            </figure>
            <div className="card-body items-center text-center">
                <h1 className="card-title text-5xl">{venue.name}</h1>
                <VenueAddress condensed={true} venue={venue}/>
                <FollowVenueButton venue={venue}/>
            </div>
        </div>
        <div className={"mb-8"}>
            <EventList products={products}/>
        </div>
    </>
}