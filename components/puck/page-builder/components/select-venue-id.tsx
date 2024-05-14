import Select, { SingleValue } from "react-select";
import { Venue } from "@models/models";
import * as React from "react";
import { useGetVenuesQuery } from "@store/apiSlice";

export default function SelectVenueId({
  onSelectVenueId,
}: {
  onSelectVenueId: (value: string) => void;
}) {
  const { data: venues } = useGetVenuesQuery();

  if (!venues) return <div>Loading...</div>;
  return (
    <div>
      <Select
        placeholder={"Select a venue"}
        classNamePrefix="select"
        getOptionLabel={(option) => option.name}
        options={venues}
        onChange={(e: SingleValue<Venue>) => {
          if (e) {
            onSelectVenueId(e.id);
          }
        }}
      />
    </div>
  );
}
