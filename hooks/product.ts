import { useLazyGetProductQuery } from "../store/apiSlice";
import { useEffect, useState } from "react";
import { Product } from "../models/models";

export default function useProduct(id: string | undefined) {
  const [getProduct] = useLazyGetProductQuery();
  const [product, setProduct] = useState<Product>();
  const [render, setRender] = useState(0);

  useEffect(() => {
    if (!id) return;
    getProduct({ product_id: id }).then((d) => setProduct(d.data));
  }, [id, render]);

  return { product, refetch: () => setRender((r) => r + 1) };
}
