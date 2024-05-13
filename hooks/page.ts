import { useEffect, useState } from "react";
import { selectAccount } from "@store/account-slice";
import { useSelector } from "react-redux";
import { Page } from "@models/models";
import { useLazyGetPageQuery } from "@store/adsSlice";

export default function usePage(page_id: number) {
  const account = useSelector(selectAccount);
  const [getPage] = useLazyGetPageQuery();
  const [page, setPage] = useState<Page>();
  const [render, setRender] = useState(0);

  useEffect(() => {
    if (!account) return;
    getPage({ page_id, account_id: account.id }).then((d) => setPage(d.data));
  }, [page_id, render, account]);

  const refetch = () => setRender((r) => r + 1);

  return { page, refetch };
}
