"use client";
import { useLazyGetProductDetailQuery } from "@store/apiSlice";
import { useSelector } from "react-redux";
import { selectCartState } from "@store/cart-slice";
import { useEffect, useState } from "react";
import { Product } from "@models/models";
import EventProductDetail from "@components/event-product-detail";
import { productTransformer } from "../transformers/getProduct";
import structuredClone from "@ungap/structured-clone";
import { useSearchParams } from "next/navigation";
import { useAppDispatch } from "@store/store";
import { setBrand } from "@store/site-slice";

export default function EventProductDetailWrapper({
  productId,
}: {
  productId: string;
}) {
  const [getProductDetail] = useLazyGetProductDetailQuery();
  const cart = useSelector(selectCartState);
  const search_params = useSearchParams();
  const variant_id = search_params.get("variant_id");
  const [product, setProduct] = useState<Product>();
  const dispatch = useAppDispatch();
  const loadProduct = async (
    productId: string,
    cartId: string,
    regionId: string,
  ) => {
    let product = await getProductDetail({
      productId: productId,
      regionId: regionId,
      cart_id: cartId,
    }).unwrap();
    dispatch(setBrand(product.brand));
    product = structuredClone(product);
    if (variant_id) {
      product.variants = product.variants.filter((v) => v.id === variant_id);
    }
    setProduct(productTransformer(product));
  };

  useEffect(() => {
    if (!productId || !cart?.region_id || !cart?.id) return;
    loadProduct(productId, cart.id, cart.region_id);
  }, [productId, cart?.region_id, cart?.id, getProductDetail]);
  return <>{product && <EventProductDetail product={product} />}</>;
}
