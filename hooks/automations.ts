import { useSelector } from "react-redux";
import { selectAccount } from "../store/account-slice";
import { useEffect, useState } from "react";
import { Automation } from "../models/models";
import { useLazyGetAutomationsQuery } from "../store/apiSlice";

export const useAutomations = () => {
  const account = useSelector(selectAccount);

  const [automations, setAutomations] = useState<Automation[]>();
  const [getAutomations] = useLazyGetAutomationsQuery();
  const [render, setRender] = useState(0);
  useEffect(() => {
    if (!account) return;
    getAutomations(account.id).then((r) => setAutomations(r.data));
  }, [account, render]);

  const refresh = () => setRender((r) => r + 1);

  return { automations, refresh };
};
