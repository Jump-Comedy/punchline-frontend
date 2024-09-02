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
import GridItem from "@components/grid-item";
import VariantRegularPrice from "@components/fields/variant-regular-price";
import { formatMoneyAmount } from "@utils/price";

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

      <PageSectionHeader title={"Denominations"}>
        <button className={"btn btn-sm btn-accent"} onClick={() => ""}>
          Add Denomination
        </button>
      </PageSectionHeader>

      {product.variants.map((v) => (
        <GridItem label={`Denomination ${formatMoneyAmount(v.prices[0])}`}>
          <VariantRegularPrice
            variant={v}
            price={v.prices[0]}
            onSave={onSave}
          />
        </GridItem>
      ))}
    </>
  );
}
