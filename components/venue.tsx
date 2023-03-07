import {Venue} from "../models/models";

type VenueProps = {
    venue: Venue
}
export function Venue({venue}: VenueProps) {
    return <div className="card w-fit bg-base-100 shadow-md image-full">
        <figure><img src="https://images.unsplash.com/photo-1446776899648-aa78eefe8ed0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&q=80" alt="Venue" /></figure>
        <div className="card-body">
            <h2 className="card-title">Venue: {venue.name}</h2>
            <p className={"whitespace-pre-line"}>{venue.address}<br/>
                {venue.city} {venue.province}<br/>
                {venue.postalCode}<br/>
                {venue.phone}</p>
            <div className="card-actions justify-end">
                <a  rel="noreferrer" target={"_blank"} href={`https://maps.google.com/?q=${venue.name} ${venue.address} ${venue.city} ${venue.province} ${venue.postalCode}`} className="btn btn-accent">View on Google Maps</a>
            </div>
        </div>
    </div>
}