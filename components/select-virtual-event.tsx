import { useGetVirtualVenuesQuery } from "@store/adsSlice";
import Select, { SingleValue } from "react-select";

type SelectVirtualEventProps = {
  onSelect: (venue: SingleValue<{ id: string; label: string }>) => void;
  venue?: { id: string; label: string };
};
export default function SelectVirtualEvent({
  onSelect,
  venue,
}: SelectVirtualEventProps) {
  const { data: venues } = useGetVirtualVenuesQuery();

  if (!venues) return <div>Loading...</div>;

  return (
    <div>
      <Select
        options={venues.map((v) => ({
          id: v.providerPlaceId as string,
          label: v.name,
        }))}
        getOptionValue={(venue) => venue.id}
        getOptionLabel={(venue) => {
          return venue.label;
        }}
        onChange={onSelect}
        defaultValue={venue}
      />
    </div>
  );
}
