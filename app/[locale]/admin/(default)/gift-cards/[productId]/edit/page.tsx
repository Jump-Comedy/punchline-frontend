"use client";
import * as React from "react";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import GiftCardEdit from "@components/gift-card-edit";
import Link from "next/link";
import { PageNameNew } from "@components/page-name-new";
import useProduct from "@hooks/product";
import usePlatformUrl from "@hooks/platform-url";

export default function Page({ params }: any) {
  const { product, refetch } = useProduct(params.productId);
  const { makeBrandAwareUrl } = usePlatformUrl();

  if (!product || !makeBrandAwareUrl) return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={"/admin/gift-cards"}
          text={"Manage Gift Cards & Passes"}
        />
        <BreadcrumbsLastItem text={`Edit ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageNameNew title={`Edit ${product.isPass ? "Pass" : "Gift Card"}`}>
        <Link
          target={"_blank"}
          className={"text-xs"}
          href={makeBrandAwareUrl(product.brand, `/e/${product.handle}`)}
        >
          View Page
        </Link>
      </PageNameNew>
      <GiftCardEdit product={product} onSave={() => refetch()} />
    </>
  );
}
