import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useLazyGetAccountVenuesQuery } from "@store/adsSlice";
import { Venue } from "@models/models";
import { selectAccount } from "@store/account-slice";

export default function useAccountVenues() {
  const account = useSelector(selectAccount);
  const [get] = useLazyGetAccountVenuesQuery();
  const [venues, setVenues] = useState<Venue[]>([]);
  const [render, setRender] = useState(0);

  useEffect(() => {
    if (!account) return;
    get(account.id).then((r) => setVenues(r?.data as Venue[]));
  }, [render, get, account]);

  return { venues, refetch: () => setRender((r) => r + 1) };
}
