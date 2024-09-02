"use client";
import { PageName } from "@components/page-name";
import * as React from "react";
import { useGetProductQuery } from "@store/apiSlice";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import GiftCardEdit from "@components/gift-card-edit";

export default function Page({ params }: any) {
  const { data: product, refetch } = useGetProductQuery(params.productId);

  if (!product) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={"/admin/gift-cards"}
          text={"Manage Gift Cards & Passes"}
        />
        <BreadcrumbsLastItem text={`Edit ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageName title={`Edit ${product.isPass ? "Pass" : "Gift Card"}`} />
      <GiftCardEdit product={product} onSave={() => refetch()} />
    </>
  );
}
