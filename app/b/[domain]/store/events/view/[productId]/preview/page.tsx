"use client";
import { useEffect, useState } from "react";
import { useLazyGetProductDetailQuery } from "@store/apiSlice";
import { Product } from "@models/models";
import ProductDetail from "@components/product-detail";
import { useSelector } from "react-redux";
import { selectCartState } from "@store/cart-slice";
import { useErrorHandler } from "@hooks/error-handler";

export default function Page({ params }: any) {
  console.log("in preview");
  const [getProductDetail] = useLazyGetProductDetailQuery();
  const cart = useSelector(selectCartState);
  const [product, setProduct] = useState<Product>();

  const loadProduct = useErrorHandler(
    async (productId: string, cartId: string, regionId: string) => {
      console.log("in load product");
      let product = await getProductDetail({
        productId: productId,
        regionId: regionId,
        cart_id: cartId,
      }).unwrap();
      console.log("after api call");
      setProduct(product);
    },
    { errorDisplay: "alert" },
  );
  useEffect(() => {
    console.log("in use effect");
    if (!params.productId || !cart?.region_id || !cart?.id) return;
    console.log("past use effect check");
    loadProduct(params.productId, cart.id, cart.region_id);
  }, [params.productId, cart?.region_id, cart?.id, getProductDetail]);
  return <>{product && <ProductDetail product={product} />}</>;
}
