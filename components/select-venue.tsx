import Places from "@components/places";
import { PlaceAddress } from "@models/models";
import SelectVirtualEvent from "@components/select-virtual-event";
import * as React from "react";
import { useEffect, useState } from "react";

type SelectVenueProps = {
  is_virtual?: boolean;
  place_name?: string;
  place_id?: string;
  onVirtualChange: (value: boolean) => void;
  onPlaceIdChange: (placeId: string) => void;
};
export default function SelectVenue({
  is_virtual,
  place_id,
  place_name,
  onVirtualChange,
  onPlaceIdChange,
}: SelectVenueProps) {
  const [virtual, setVirtual] = useState(is_virtual);
  useEffect(() => {
    onVirtualChange(virtual ? virtual : false);
  }, [virtual]);
  return (
    <div>
      {!virtual && (
        <div className={"form-control"}>
          <div className={"label"}>
            <span className={"label-text"}>
              Venue {!place_name && <span>(start typing a name)</span>}
            </span>
          </div>

          <Places
            name={"providerPlaceId"}
            defaultValue={{
              label: place_name ? place_name : "",
              value: place_id ? place_id : "",
            }}
            onChange={(pa: PlaceAddress) => {
              onPlaceIdChange(pa.id);
            }}
          />
          <span className={"label-text mt-1"}>
            <button
              type={"button"}
              className={"link"}
              onClick={() => setVirtual(true)}
            >
              Virtual event?
            </button>
          </span>
        </div>
      )}
      {virtual && (
        <div className={"form-control"}>
          <div className={"label"}>
            <span className={"label-text"}>
              Virtual Venue {!place_name && <span>(start typing a name)</span>}
            </span>
          </div>
          <SelectVirtualEvent
            venue={{
              id: place_id as string,
              label: place_name as string,
            }}
            onSelect={(venue) => {
              if (venue) {
                onPlaceIdChange(venue.id);
              }
            }}
          />
          <span className={"label-text mt-1"}>
            <button
              type={"button"}
              className={"link"}
              onClick={() => setVirtual(false)}
            >
              Physical venue?
            </button>
          </span>
        </div>
      )}
    </div>
  );
}
