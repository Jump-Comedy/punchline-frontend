import Select, { SingleValue } from "react-select";
import { Participant } from "@models/models";
import * as React from "react";
import { useGetAllParticipantsQuery } from "@store/apiSlice";

export default function SelectParticipantSlug({
  onSelectSlug,
}: {
  onSelectSlug: (value: string) => void;
}) {
  const { data: participants } = useGetAllParticipantsQuery();

  if (!participants) return <div>Loading...</div>;
  return (
    <div>
      <Select
        placeholder={"Select a comic"}
        classNamePrefix="select"
        getOptionLabel={(option) => option.name}
        options={participants}
        onChange={(e: SingleValue<Participant>) => {
          if (e) {
            onSelectSlug(e.slug);
          }
        }}
      />
    </div>
  );
}
