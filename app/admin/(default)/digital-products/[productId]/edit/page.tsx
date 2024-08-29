"use client";
import { PageNameNew } from "@components/page-name-new";
import PageSectionHeader from "@components/page-section-header";
import { useGetProductQuery } from "@store/apiSlice";
import * as React from "react";
import ProductThumbnail from "@components/fields/product-thumbnail";
import ProductTitle from "@components/fields/product-title";
import ProductDescription from "@components/fields/product-description";
import ProductStatus from "@components/fields/product-status";

export default function Page({ params }: any) {
  const { data: product, refetch } = useGetProductQuery(params.productId);

  const onSave = () => {
    refetch();
  };
  if (!product) return <div>Loading...</div>;
  return (
    <div>
      <PageNameNew title={"Edit Digital Product"} />

      <PageSectionHeader title={"Basic Info"} />
      <ProductThumbnail product={product} onSave={onSave} />
      <ProductTitle product={product} onSave={onSave} />
      <ProductDescription product={product} onSave={onSave} />
      <ProductStatus product={product} onSave={onSave} />
    </div>
  );
}
