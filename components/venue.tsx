import {Venue} from "../models/models";
import {VenueAddress} from "./venue-address";
import React from "react";
import Link from "next/link";
import {FaCalendar, FaCalendarAlt} from "react-icons/fa";

type VenueProps = {
    venue: Venue
}
export function Venue({venue}: VenueProps) {
    return  <div className={"grid-cols-1  bg-gray-100 p-4"}>
        <Link className={"btn btn-accent w-full"} href={`/${venue.slug}`}><FaCalendarAlt className={"mr-4 text-xl"} /> See more events at {venue.name}</Link>
        <div className="flex flex-wrap p-4">
        <div className={"basis-1/2"}>
            <h2 className="card-title">{venue.name}</h2>
            <div className={"mb-2"}><VenueAddress venue={venue}/></div>
            <div className={"card-actions"}>
                <div className={"grid grid-cols-1 gap-2"}>
                    <Link target={"_blank"} href={`https://maps.google.com/?q=${venue.name} ${venue.address} ${venue.city.name} ${venue.province} ${venue.postalCode}`} className="btn btn-outline btn-xs">Google Maps</Link>
                </div>
            </div>
        </div>
        <div className={"basis-1/2"}><img src={venue.thumbnail} alt={venue.name} className={"object-fill"} /></div>
    </div>
    </div>
}