import { useEffect, useState } from "react";
import { useLazyFindEventsQuery } from "@store/adsSlice";
import { Product } from "@models/models";
import { initializeLocation } from "@utils/product-page-utils";

export default function useLocationAwareEvents() {
  const [findEvents] = useLazyFindEventsQuery();
  const [events, setEvents] = useState<Product[]>();

  useEffect(() => {
    initializeLocation().then((r) => {
      findEvents({ latitude: r.lat, longitude: r.lon }).then((d) =>
        setEvents(d.data),
      );
    });
  }, []);
  return { events };
}
