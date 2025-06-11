import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useEffect, useState } from "react";
import { useLazyGetPaymentDestinationsQuery } from "@store/adsSlice";
import { PaymentDestination } from "@models/models";

export default function usePaymentDestinations() {
  const account = useSelector(selectAccount);
  const [getPaymentDestinations] = useLazyGetPaymentDestinationsQuery();
  const [payment_destinations, setPaymentDestinations] =
    useState<PaymentDestination[]>();
  const [render, setRender] = useState(0);

  useEffect(() => {
    if (!account) return;
    getPaymentDestinations(account.id).then((r) =>
      setPaymentDestinations(r.data),
    );
  }, [account, render]);

  return {
    payment_destinations,
    refetch: () => {
      setRender((r) => r + 1);
    },
  };
}
