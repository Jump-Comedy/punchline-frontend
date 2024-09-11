import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { selectAccount } from "@store/account-slice";
import { useLazyGetAbandonedCartsQuery } from "@store/apiSlice";
import { Cart } from "@medusajs/medusa";

export default function useAdCampaigns() {
  const account = useSelector(selectAccount);
  const [carts, setCarts] = useState<Cart[]>();
  const [getAbandonedCarts] = useLazyGetAbandonedCartsQuery();
  const [render, setRender] = useState(0);

  useEffect(() => {
    if (!account) return;
    getAbandonedCarts(account.id).then((r) => setCarts(r.data));
  }, [account, render]);

  return { carts, refetch: () => setRender((r) => r + 1) };
}
