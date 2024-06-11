import { useEffect, useState } from "react";
import { Product } from "@models/models";
import { useLazyFindEventsQuery } from "@store/adsSlice";

type EventsProps = {
  type?: string;
  account_id?: string;
  slug?: string;
};
export default function useEvents(props: EventsProps) {
  const [findEvents] = useLazyFindEventsQuery();
  const [events, setEvents] = useState<Product[]>();
  const [render, setRender] = useState(0);

  useEffect(() => {
    findEvents(props).then((d) => setEvents(d.data));
  }, [props.type, props.account_id, render]);

  const refetch = () => setRender((r) => r + 1);

  return { events, refetch };
}
