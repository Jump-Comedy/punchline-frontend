import { useSelector } from "react-redux";
import { selectAccount } from "../store/account-slice";
import {
  useLazyGetProductCategoriesForAccountQuery,
  useLazyGetSeatingChartsQuery,
} from "../store/apiSlice";
import { useEffect, useState } from "react";
import { ProductCategory } from "../models/models";

export default function useProductCategories() {
  const account = useSelector(selectAccount);
  const [getProductCategories] = useLazyGetProductCategoriesForAccountQuery();
  const [productCategories, setProductCategories] =
    useState<ProductCategory[]>();
  const [render, setRender] = useState(0);
  useEffect(() => {
    if (!account) return;
    getProductCategories(account.id).then((r) => setProductCategories(r.data));
  }, [account, render]);

  return { productCategories, refetch: () => setRender((r) => r + 1) };
}
