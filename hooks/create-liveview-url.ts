"use client";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useAdminUser } from "@hooks/admin-user";

export default function useLiveViewUrl() {
  const account = useSelector(selectAccount);
  const { picture, apiToken } = useAdminUser();
  const createLiveViewUrl = (url: string) => {
    if (!picture || !account) return "";
    return `${process.env.NEXT_PUBLIC_ADS_SERVICE_BASE_URL}/store/set-user-info?picture=${picture}&account_id=${account.id}&api_token=${apiToken}&live_view=${url}`;
  };

  return { createLiveViewUrl };
}
