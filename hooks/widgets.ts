import { useEffect, useState } from "react";
import { useLazyGetWidgetsQuery } from "@store/adsSlice";
import { selectAccount } from "@store/account-slice";
import { useSelector } from "react-redux";
import { Widget } from "@models/models";

export default function useWidgets() {
  const account = useSelector(selectAccount);
  const [getWidgets] = useLazyGetWidgetsQuery();
  const [widgets, setWidgets] = useState<Widget[]>([]);
  const [render, setRender] = useState(0);

  useEffect(() => {
    if (!account) return;
    getWidgets({ account_id: account.id }).then((response) => {
      setWidgets(response?.data || []);
    });
  }, [render, getWidgets, account]);

  return { widgets, refetch: () => setRender((r) => r + 1) };
}
