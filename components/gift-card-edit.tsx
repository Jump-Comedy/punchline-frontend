import { Product } from "@models/models";
import PageSectionHeader from "@components/page-section-header";
import CopyUrl from "@components/copy-url";
import { FaCopy, FaTrash } from "react-icons/fa";
import * as React from "react";
import ProductThumbnail from "@components/fields/product-thumbnail";
import ProductTitle from "@components/fields/product-title";
import ProductDescription from "@components/fields/product-description";
import ProductStatus from "@components/fields/product-status";
import ProductAddToCartMessage from "@components/fields/product-add-to-cart-message";
import GridItem from "@components/grid-item";
import VariantRegularPrice from "@components/fields/variant-regular-price";
import { formatMoneyAmount } from "@utils/price";
import AddGiftCardDenomination from "@components/add-gift-card denomination";
import {
  useDeleteGiftCardDenominationMutation,
  useUpdateGiftCardProductCategoryRestrictionsMutation,
} from "@store/apiSlice";
import { useErrorHandler } from "@hooks/error-handler";
import ConfirmPromptButton from "@components/confirm-prompt-button";
import ProductCategories from "@components/fields/product-categories";
import ProductRank from "./fields/product-rank";
import ProductPassUsageLimit from "@components/fields/product-pass-usage-limit";
import ProductPassInventory from "@components/fields/product-pass-inventory";
import ProductReservePassesOnCheckout from "@components/fields/product-reserve-passes-on-checkout";
import ProductPassDates from "@components/fields/product-pass-dates";
import ProductFeaturedProducts from "@components/fields/product-featured-products";
import ProductBrand from "@components/fields/product-brand";
import usePlatformUrl from "@hooks/platform-url";

export default function GiftCardEdit({
  product,
  onSave,
}: {
  product: Product;
  onSave: () => void;
}) {
  const [deleteGiftCardDenomination] = useDeleteGiftCardDenominationMutation();
  const [updateGiftCardProductCategoryRestrictions] =
    useUpdateGiftCardProductCategoryRestrictionsMutation();
  const { makeBrandAwareUrl } = usePlatformUrl();
  const handleDeleteGiftCardDenomination = useErrorHandler(
    async (variant_id) => {
      await deleteGiftCardDenomination(variant_id).unwrap();
      onSave();
    },
    { successMessage: "Deleted successfully" },
  );
  const handleUpdateGiftCardProductCategoryRestrictions = useErrorHandler(
    async ({ value }: { value: string[] }) => {
      await updateGiftCardProductCategoryRestrictions({
        product_id: product.id,
        category_ids: value,
      }).unwrap();
      onSave();
    },
    { successMessage: "Updated successfully" },
  );
  if (!makeBrandAwareUrl) return <div></div>;
  return (
    <>
      <PageSectionHeader title={"Basic Info"}>
        <CopyUrl
          path={makeBrandAwareUrl(product.brand, `/e/${product.handle}`)}
        >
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
      {product.isPass && (
        <>
          <ProductRank product={product} onSave={onSave} />
          <GridItem label={"Price"}>
            <VariantRegularPrice
              variant={product.variants[0]}
              price={product.variants[0].prices[0]}
              onSave={onSave}
            />
          </GridItem>
          <ProductPassInventory variant={product.variants[0]} onSave={onSave} />
          <ProductPassUsageLimit product={product} onSave={onSave} />
          <ProductPassDates product={product} onSave={onSave} />
          <ProductReservePassesOnCheckout product={product} onSave={onSave} />
        </>
      )}
      <ProductBrand product={product} onSave={onSave} />
      <ProductAddToCartMessage product={product} onSave={onSave} />

      {!product.isPass && (
        <>
          <div className={"mb-4"} />
          <PageSectionHeader title={"Denominations"}>
            <AddGiftCardDenomination
              product_id={product.id}
              classNames={"btn btn-xs btn-accent"}
              onSuccess={() => onSave()}
            />
          </PageSectionHeader>
        </>
      )}

      {!product.isPass && (
        <>
          {product.variants.map((v) => (
            <GridItem
              key={v.id}
              label={`Denomination ${formatMoneyAmount(v.prices[0])}`}
            >
              <div className={"flex gap-x-2 items-center"}>
                <VariantRegularPrice
                  variant={v}
                  price={v.prices[0]}
                  onSave={onSave}
                />
                {product.variants.length > 1 && (
                  <div>
                    <ConfirmPromptButton
                      title={"Confirm Delete"}
                      description={
                        "Are you sure you want to delete this denomination?"
                      }
                      buttonLabel={<FaTrash />}
                      classNames={"text-gray-500"}
                      onConfirm={() => handleDeleteGiftCardDenomination(v.id)}
                    />
                  </div>
                )}
              </div>
            </GridItem>
          ))}
        </>
      )}
      <div className={"mb-4"} />
      <PageSectionHeader title={"Optionally Restrict to Categories"} />
      <ProductCategories
        hide_if_only_one={false}
        categories={product.giftCardProductCategoryRestrictions.map(
          (r) => r.productCategory,
        )}
        saveHandler={handleUpdateGiftCardProductCategoryRestrictions}
      />
      <ProductFeaturedProducts product={product} onSave={onSave} />
    </>
  );
}
