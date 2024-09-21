import { Venue } from "../models/models";

export function getVenueAddress(venue: Venue): string {
  return `${venue.address} ${venue.city?.name} ${venue.province} ${venue.postalCode}`;
}
