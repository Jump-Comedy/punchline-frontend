import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { Brand } from "@models/models";

export default function usePlatformUrl(brand?: Brand) {
  const account = useSelector(selectAccount);
  const makeUrl = (path: string) => {
    if (!account) return "";
    if (brand && brand.domain) {
      return `https://${brand.domain}${path}`;
    } else {
      return `${account.platform.base_url}${path}`;
    }
  };

  return { makeUrl: account ? makeUrl : undefined };
}
