import { useEffect, useState } from "react";
import { Product } from "@models/models";
import { useLazyFindEventsQuery } from "@store/adsSlice";

type EventsProps = {
  type: string;
  account_id: string;
};
export default function useEvents({ account_id, type }: EventsProps) {
  const [findEvents] = useLazyFindEventsQuery();
  const [events, setEvents] = useState<Product[]>();
  const [render, setRender] = useState(0);

  useEffect(() => {
    findEvents({ type, account_id: account_id }).then((d) => setEvents(d.data));
  }, [type, render]);

  const refetch = () => setRender((r) => r + 1);

  return { events, refetch };
}
