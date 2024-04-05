import { selectAccount } from "../store/account-slice";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { AccountPrivilege } from "../models/models";
import { useLazyGetAccountPrivilegesQuery } from "../store/apiSlice";

export default function useAccountPrivileges() {
  const account = useSelector(selectAccount);
  const [getAccountPrivileges] = useLazyGetAccountPrivilegesQuery();
  const [accountPrivileges, setAccountPrivileges] =
    useState<AccountPrivilege[]>();
  const [render, setRender] = useState(0);

  useEffect(() => {
    if (!account) return;
    getAccountPrivileges(account.id).then((d) => setAccountPrivileges(d.data));
  }, [account, render]);

  const refetch = () => setRender((r) => r + 1);

  return { accountPrivileges, refetch };
}
