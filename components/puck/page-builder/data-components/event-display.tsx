import useEvents from "@hooks/events";
import React from "react";
import { EventList } from "@components/event-list";

export default function EventDisplay({
  account_id,
  event_count,
}: {
  account_id: string;
  event_count: number;
}) {
  const { events } = useEvents({ account_id, type: "upcoming" });

  if (!events) return <div>Loading...</div>;
  return (
    <div>
      <EventList showEventDisplayOptions={false} products={events} />
    </div>
  );
}
