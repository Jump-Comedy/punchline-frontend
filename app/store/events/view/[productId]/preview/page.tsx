"use client";
import { useEffect, useState } from "react";
import { useLazyGetProductDetailQuery } from "../../../../../../store/apiSlice";
import { Product } from "../../../../../../models/models";
import ProductDetail from "../../../../../../components/product-detail";
import { useSelector } from "react-redux";
import { selectCartState } from "../../../../../../store/cart-slice";

export default function Page({ params }: any) {
  const [getProductDetail] = useLazyGetProductDetailQuery();
  const cart = useSelector(selectCartState);
  const [product, setProduct] = useState<Product>();
  useEffect(() => {
    if (!params.productId || !cart) return;
    const load = async () => {
      setProduct(
        (
          await getProductDetail({
            productId: params.productId as string,
            regionId: cart.region_id as string,
          })
        ).data as Product,
      );
    };
    load();
  }, [params.productId, cart, getProductDetail]);
  if (!product) return <div>Loading...</div>;
  return <ProductDetail product={product} />;
}
