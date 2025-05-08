"use client";
import { useLazyGetProductDetailQuery } from "@store/apiSlice";
import { useSelector } from "react-redux";
import { selectCartState } from "@store/cart-slice";
import React, { useEffect, useState } from "react";
import { Product } from "@models/models";
import DigitalProductDetail from "./digital-product-detail";
import { useAppDispatch } from "@store/store";
import { setBrand } from "@store/site-slice";

export default function DigitalProductDetailWrapper({
  productId,
}: {
  productId: string;
}) {
  const [getProductDetail] = useLazyGetProductDetailQuery();
  const cart = useSelector(selectCartState);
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
    setProduct(product);
  };

  useEffect(() => {
    if (!productId || !cart?.region_id || !cart?.id) return;
    loadProduct(productId, cart.id, cart.region_id);
  }, [productId, cart?.region_id, cart?.id, getProductDetail]);
  return <>{product && <DigitalProductDetail product={product} />}</>;
}
