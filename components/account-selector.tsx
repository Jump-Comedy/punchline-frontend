import { useGetAccountsQuery } from "../store/apiSlice";
import { useSelector } from "react-redux";
import * as React from "react";
import { selectAccount } from "../store/account-slice";
import useLiveViewUrl from "@hooks/create-liveview-url";


export default function AccountSelector() {
  const { data: accounts = [] } = useGetAccountsQuery();
  const account = useSelector(selectAccount);
  const { createLiveViewUrl } = useLiveViewUrl();

  return (
    <>
      <div className={"ml-2 flex gap-x-1"}>
        <div className={"text-sm"}>{account && account.name}</div>
        {accounts.length > 1 && (
          <a
            href={createLiveViewUrl("/live/accounts/picker")}
            className={"mr-2 text-xs text-gray-500"}
          >
            Change
          </a>
        )}
      </div>
    </>
  );
}
