import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useEffect, useState } from "react";
import { useLazyGetTipaltiPaymentDestinationQuery } from "@store/adsSlice";
import { PaymentDestination } from "@models/models";

export default function usePaymentDestination() {
  const account = useSelector(selectAccount);
  const [getPaymentDestination] = useLazyGetTipaltiPaymentDestinationQuery();
  const [payment_destination, setPaymentDestination] =
    useState<PaymentDestination | null>();

  useEffect(() => {
    if (!account) return;

    getPaymentDestination(account.id).then((r) =>
      setPaymentDestination(r.data),
    );
  }, [account]);

  return { payment_destination };
}
