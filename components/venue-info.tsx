import { Venue as VenueModel } from "../models/models";
import React from "react";
import { Venue } from "./venue";

export type VenueInfoProps = {
  venue: VenueModel;
};

export function VenueInfo({ venue }: VenueInfoProps) {
  return (
    <div className="mt-10">
      <Venue venue={venue} />
    </div>
  );
}
