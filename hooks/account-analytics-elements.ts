import { useAccount } from "@hooks/account";
import { useEffect, useState } from "react";
import { useLazyGetAccountAnalyticsElementsQuery } from "@store/adsSlice";
import { AnalyticsElement } from "@models/models";

export default function useAccountAnalyticsElements() {
  const { account } = useAccount();
  const [analyticsElements, setAnalyticsElements] =
    useState<AnalyticsElement[]>();
  const [getAccountAnalyticsElements] =
    useLazyGetAccountAnalyticsElementsQuery();
  const [render, setRender] = useState(0);
  useEffect(() => {
    if (!account) return;
    getAccountAnalyticsElements(account.id).then((r) =>
      setAnalyticsElements(r.data),
    );
  }, [account, render]);

  return { analyticsElements, refetch: () => setRender(render + 1) };
}
