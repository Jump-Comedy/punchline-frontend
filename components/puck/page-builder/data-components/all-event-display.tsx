import React from "react";
import SearchBox from "@components/search-box";
import EventThumbnailList from "@components/event-thumbnail-list";
import useLocationAwareEvents from "@hooks/location-aware-events";

export default function AllEventsWithSearch() {
  const { events } = useLocationAwareEvents();

  if (!events) return <div>Loading...</div>;
  return (
    <div>
      <div className={"mb-4"}>
        <SearchBox indexes={["products"]} />
      </div>
      <EventThumbnailList products={events} />
    </div>
  );
}
