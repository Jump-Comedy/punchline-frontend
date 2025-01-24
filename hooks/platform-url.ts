import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";

export default function usePlatformUrl() {
  const account = useSelector(selectAccount);
  const makeUrl = (path: string) => {
    if (!account) return "";
    return `${account.platform.base_url}${path}`;
  };

  return { makeUrl: account ? makeUrl : undefined };
}
