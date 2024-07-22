import Link from "next/link";
import React from "react";
import { Product } from "@models/models";
import { isRootDomain } from "@utils/get-menu-item-resolved-url";

function getPageInfo(
  product: Product,
): { path: string; label: string } | undefined {
  if (product.brand?.more_from_creator_label) {
    if (isRootDomain()) {
      return {
        label: product.brand.more_from_creator_label,
        path: `/b/${product.brand.slug}`,
      };
    } else {
      return {
        label: product.brand.more_from_creator_label,
        path: `/index`,
      };
    }
  } else if (product.categories?.length) {
    return {
      label: "See more events from this creator",
      path: `/x/${product.categories[0].handle}`,
    };
  }
}
export default function MoreFromCategoryLink({
  product,
}: {
  product: Product;
}) {
  const page_info = getPageInfo(product);
  if (!page_info) return <div></div>;
  return (
    <div className={"my-4 text-center text-sm"}>
      <Link className={"link"} href={page_info.path}>
        {page_info.label}
      </Link>
    </div>
  );
}
