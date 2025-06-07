import { useSelector } from "react-redux";
import { selectAccount } from "../store/account-slice";
import { useEffect, useState } from "react";
import { MailingList } from "../models/models";
import { useLazyGetMailingListsByAccountIdQuery } from "@store/adsSlice";

export default function useMailingLists() {
  const account = useSelector(selectAccount);
  const [getMailingListsByAccountId] = useLazyGetMailingListsByAccountIdQuery();
  const [mailing_lists, setMailingLists] = useState<MailingList[]>();
  const [render, setRender] = useState(0);

  const refetch = () => {
    setRender((r) => r + 1);
  };

  useEffect(() => {
    if (!account) return;
    const load = async () => {
      const result = await getMailingListsByAccountId(account.id).unwrap();
      setMailingLists(result);
    };
    load();
  }, [account, render]);

  return { mailing_lists, refetch };
}
