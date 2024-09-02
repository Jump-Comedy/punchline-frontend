"use client";
import { PageName } from "@components/page-name";
import * as React from "react";
import useProduct from "@hooks/product";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import GiftCardEdit from "@components/gift-card-edit";

export default function Page({ params }: any) {
  const product = useProduct(params.productId);

  if (!product) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={"/admin/gift-cards"}
          text={"Manage Gift Cards"}
        />
        <BreadcrumbsLastItem text={`Edit ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageName title={"Edit Gift Card"} />
      <GiftCardEdit product={product} onSave={() => ""} />
    </>
  );
}
