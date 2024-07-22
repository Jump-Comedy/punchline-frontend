import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useEffect, useState } from "react";
import { ReferralLink } from "@models/models";
import { useLazyGetReferralLinksQuery } from "@store/adsSlice";

export function useReferralLinks() {
  const account = useSelector(selectAccount);
  const [referralLinks, setReferralLinks] = useState<ReferralLink[]>();
  const [getReferralLinks] = useLazyGetReferralLinksQuery();
  const [render, setRender] = useState(0);

  useEffect(() => {
    if (!account) return;
    getReferralLinks(account.id).then((r) => setReferralLinks(r.data));
  }, [account, render]);

  return { referralLinks, refetch: () => setRender((r) => r + 1) };
}
