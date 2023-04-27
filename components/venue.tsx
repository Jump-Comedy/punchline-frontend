import {Venue} from "../models/models";
import {VenueAddress} from "./venue-address";
import React from "react";
import Link from "next/link";

type VenueProps = {
    venue: Venue
}
export function Venue({venue}: VenueProps) {
    return  <div className={"grid-cols-1"}>
        <Link className={"btn btn-secondary w-full mb-2"} href={`/${venue.slug}`}>See more events at {venue.name}</Link>
        <div className="flex flex-wrap bg-gray-100 p-4">
        <div className={"basis-1/2"}>
            <h2 className="card-title">{venue.name}</h2>
            <div className={"mb-2"}><VenueAddress venue={venue}/></div>
            <div className={"card-actions"}>
                <div className={"grid grid-cols-1 gap-2"}>
                    <Link target={"_blank"} href={`https://maps.google.com/?q=${venue.name} ${venue.address} ${venue.city} ${venue.province} ${venue.postalCode}`} className="btn btn-secondary btn-xs">Google Maps</Link>
                    <Link className={"btn btn-secondary btn-xs"} href={`/${venue.slug}`}>View Venue Page</Link>
                </div>
            </div>
        </div>
        <div className={"basis-1/2"}><img src={venue.picture} alt={venue.name} className={"object-fill"} /></div>
    </div>
    </div>
}