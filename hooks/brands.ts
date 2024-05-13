import { selectAccount } from "@store/account-slice";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { Brand } from "@models/models";
import { useLazyGetBrandsQuery } from "@store/adsSlice";

export default function useBrands() {
  const account = useSelector(selectAccount);
  const [getBrands] = useLazyGetBrandsQuery();
  const [brands, setBrands] = useState<Brand[]>();
  const [render, setRender] = useState(0);

  useEffect(() => {
    if (!account) return;
    getBrands(account.id).then((d) => setBrands(d.data));
  }, [account, render]);

  const refetch = () => setRender((r) => r + 1);

  return { brands, refetch };
}
