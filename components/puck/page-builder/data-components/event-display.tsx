import useEvents from "@hooks/events";
import React, { useEffect } from "react";
import { EventList } from "@components/event-list";

export default function EventDisplay({
  account_id,
  event_count,
  slug,
}: {
  account_id?: string;
  slug?: string;
  event_count: number;
}) {
  const { events, refetch } = useEvents({ account_id, slug, type: "upcoming" });

  useEffect(() => {
    refetch();
  }, [event_count, account_id, slug]);

  if (!events) return <div>Loading...</div>;
  return (
    <div>
      <EventList showEventDisplayOptions={false} products={events} />
    </div>
  );
}
