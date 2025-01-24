"use client";
import { PageNameNew } from "@components/page-name-new";
import PageSectionHeader from "@components/page-section-header";
import * as React from "react";
import ProductThumbnail from "@components/fields/product-thumbnail";
import ProductTitle from "@components/fields/product-title";
import ProductDescription from "@components/fields/product-description";
import ProductStatus from "@components/fields/product-status";
import VariantPrice from "@components/fields/variant-prices";
import CopyUrl from "@components/copy-url";
import { FaCopy } from "react-icons/fa";
import Link from "next/link";
import ProductFeaturedProducts from "@components/fields/product-featured-products";
import useProduct from "@hooks/product";
import { useAccount } from "@hooks/account";
import usePlatformUrl from "@hooks/platform-url";

export default function Page({ params }: any) {
  const { product, refetch } = useProduct(params.productId);
  const { account } = useAccount();
  const { makeBrandAwareUrl } = usePlatformUrl();

  const onSave = () => {
    refetch();
  };
  if (!product || !account || !makeBrandAwareUrl) return <div>Loading...</div>;
  return (
    <div>
      <PageNameNew title={"Edit Digital Product"}>
        <div className={"text-center"}>
          <Link
            target={"_blank"}
            className={"text-xs"}
            href={makeBrandAwareUrl(product.brand, `/e/${product.handle}`)}
          >
            View Product Page
          </Link>
        </div>
      </PageNameNew>

      <PageSectionHeader title={"Basic Info"}>
        <CopyUrl path={`/e/${product.handle}`}>
          <div className="btn btn-accent btn-xs">
            <FaCopy />
            Copy URL / QR Code
          </div>
        </CopyUrl>
      </PageSectionHeader>
      <ProductThumbnail product={product} onSave={onSave} />
      <ProductTitle product={product} onSave={onSave} />
      <ProductDescription product={product} onSave={onSave} />
      <ProductStatus product={product} onSave={onSave} />
      <VariantPrice onSave={onSave} variant={product.variants[0]} />
      <ProductFeaturedProducts product={product} onSave={onSave} />
    </div>
  );
}
