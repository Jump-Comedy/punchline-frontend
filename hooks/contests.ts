import { selectAccount } from "@store/account-slice";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { Contest } from "@models/models";
import { useLazyGetContestsQuery } from "@store/adsSlice";

export default function useContests() {
  const account = useSelector(selectAccount);
  const [getContests] = useLazyGetContestsQuery();
  const [contests, setContests] = useState<Contest[]>();
  const [render, setRender] = useState(0);

  useEffect(() => {
    if (!account) return;
    getContests(account.id).then((d) => setContests(d.data));
  }, [account, render]);

  const refetch = () => setRender((r) => r + 1);

  return { contests, refetch };
}
