import { Product } from "@models/models";
import PageSectionHeader from "@components/page-section-header";
import CopyUrl from "@components/copy-url";
import { FaCopy } from "react-icons/fa";
import * as React from "react";
import ProductThumbnail from "@components/fields/product-thumbnail";
import ProductTitle from "@components/fields/product-title";
import ProductDescription from "@components/fields/product-description";
import ProductStatus from "@components/fields/product-status";
import ProductAddToCartMessage from "@components/fields/product-add-to-cart-message";

export default function GiftCardEdit({
  product,
  onSave,
}: {
  product: Product;
  onSave: () => void;
}) {
  return (
    <>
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
      <ProductAddToCartMessage product={product} onSave={onSave} />
    </>
  );
}
