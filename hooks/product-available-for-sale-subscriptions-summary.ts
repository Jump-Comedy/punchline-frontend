import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useEffect, useState } from "react";
import { ProductAvailableForSaleSubscriptionSummaryRow } from "@models/models";
import { useLazyGetProductAvailableForSaleSubscriptionsSummaryQuery } from "@store/adsSlice";

export default function useProductAvailableForSaleSubscriptionsSummary() {
  const account = useSelector(selectAccount);
  const [get] = useLazyGetProductAvailableForSaleSubscriptionsSummaryQuery();
  const [summary, setSummary] =
    useState<ProductAvailableForSaleSubscriptionSummaryRow[]>();

  useEffect(() => {
    if (!account) return;
    const load = async () => {
      setSummary(await get(account.id).unwrap());
    };
    load();
  }, [account]);

  return { summary };
}
