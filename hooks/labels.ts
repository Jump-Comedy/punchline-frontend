import { useEffect, useState } from "react";
import { Label } from "@models/models";
import { useLazyGetLabelsQuery } from "@store/adsSlice";
import { selectAccount } from "@store/account-slice";
import { useSelector } from "react-redux";

export default function useLabels() {
  const [getLabels] = useLazyGetLabelsQuery();
  const account = useSelector(selectAccount);
  const [labels, setLabels] = useState<Label[]>();
  const [render, setRender] = useState(0);

  useEffect(() => {
    if (!account) return;
    getLabels(account.id).then((d) => setLabels(d.data));
  }, [account, render]);

  const refetch = () => setRender((r) => r + 1);

  return { labels, refetch };
}
