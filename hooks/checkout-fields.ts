import { useSelector } from "react-redux";
import { selectAccount } from "../store/account-slice";
import { useEffect, useState } from "react";
import { AdditionalCheckoutField } from "../models/models";
import { useLazyGetAdditionalCheckoutFieldsQuery } from "@store/adsSlice";

export function useCheckoutFields() {
  const account = useSelector(selectAccount);
  const [checkoutFields, setCheckoutFields] =
    useState<AdditionalCheckoutField[]>();
  const [getAdditionalCheckoutFields] =
    useLazyGetAdditionalCheckoutFieldsQuery();
  const [render, setRender] = useState(0);

  useEffect(() => {
    if (!account) return;
    getAdditionalCheckoutFields(account.id).then((r) =>
      setCheckoutFields(r.data),
    );
  }, [account, render]);

  return { checkoutFields, refetch: () => setRender((r) => r + 1) };
}
