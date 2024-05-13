import { useEffect, useState } from "react";
import { Brand } from "@models/models";
import { useLazyGetBrandQuery } from "@store/adsSlice";
import { selectAccount } from "@store/account-slice";
import { useSelector } from "react-redux";

export default function useBrand(brand_id: number) {
  const account = useSelector(selectAccount);
  const [getBrand] = useLazyGetBrandQuery();
  const [brand, setBrand] = useState<Brand>();
  const [render, setRender] = useState(0);

  useEffect(() => {
    if (!account) return;
    getBrand({ brand_id, account_id: account.id }).then((d) =>
      setBrand(d.data),
    );
  }, [brand_id, render, account]);

  const refetch = () => setRender((r) => r + 1);

  return { brand, refetch };
}
