import React from "react";
import EventThumbnailList from "@components/event-thumbnail-list";
import useLocationAwareEvents from "@hooks/location-aware-events";

export default function AllEventsDisplay() {
  const { events } = useLocationAwareEvents();

  if (!events) return <div>Loading...</div>;
  return <EventThumbnailList products={events} />;
}
