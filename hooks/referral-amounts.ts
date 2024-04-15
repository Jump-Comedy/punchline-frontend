import { useSelector } from "react-redux";
import { selectAccount } from "../store/account-slice";
import { useEffect, useState } from "react";
import { ReferralFeeAmounts } from "../models/models";
import { useGetPayableReferralFeeAmountsMutation } from "../store/apiSlice";
import { useToastErrorHandler } from "./toast-error-handler";

export function useReferralAmounts() {
  const account = useSelector(selectAccount);
  const [referralAmounts, setReferralAmounts] =
    useState<ReferralFeeAmounts[]>();
  const [getPayableReferralFeeAmounts] =
    useGetPayableReferralFeeAmountsMutation();

  const load = useToastErrorHandler(async (accountId: string) => {
    setReferralAmounts(await getPayableReferralFeeAmounts(accountId).unwrap());
  });

  useEffect(() => {
    if (!account) return;
    load(account.id);
  }, [account]);

  return referralAmounts;
}
