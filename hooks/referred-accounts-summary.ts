import { useSelector } from "react-redux";
import { selectAccount } from "../store/account-slice";
import { useEffect, useState } from "react";
import { ReferredAccountTotal } from "../models/models";
import { useGetReferredAccountsSummaryMutation } from "../store/apiSlice";
import { useToastErrorHandler } from "./toast-error-handler";

export function useReferredAccountSummary() {
  const account = useSelector(selectAccount);
  const [referredAccountTotals, setReferredAccountTotals] =
    useState<ReferredAccountTotal[]>();
  const [getReferredAccountsSummary] = useGetReferredAccountsSummaryMutation();

  const load = useToastErrorHandler(async (accountId: string) => {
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
