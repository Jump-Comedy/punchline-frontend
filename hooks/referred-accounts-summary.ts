import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useEffect, useState } from "react";
import { ReferredAccountTotal } from "@models/models";
import { useGetReferredAccountsSummaryMutation } from "@store/apiSlice";
import { useErrorHandler } from "@hooks/error-handler";

export function useReferredAccountSummary() {
  const account = useSelector(selectAccount);
  const [referredAccountTotals, setReferredAccountTotals] =
    useState<ReferredAccountTotal[]>();
  const [getReferredAccountsSummary] = useGetReferredAccountsSummaryMutation();

  const load = useErrorHandler(async (accountId: string) => {
    setReferredAccountTotals(
      await getReferredAccountsSummary(accountId).unwrap(),
    );
  });

  useEffect(() => {
    if (!account) return;
    load(account.id);
  }, [account]);

  return { referredAccountTotals };
}
