import GridItem from "@components/grid-item";
import VariantPricing from "@components/variant-pricing";
import * as React from "react";
import { useEffect, useState } from "react";
import { useDeleteStoreProductCacheMutation } from "@store/apiSlice";
import { MoneyAmount } from "@medusajs/medusa";
import { ProductVariant } from "@models/models";
import VariantRegularPrice from "@components/fields/variant-regular-price";

export default function VariantPrice({
  variant,
  onSave,
}: {
  variant: ProductVariant;
  onSave?: () => void;
}) {
  const [deleteStoreProductCache] = useDeleteStoreProductCacheMutation();
  const [nonPriceListPrices, setNonPriceListPrices] = useState<MoneyAmount[]>();
  useEffect(() => {
    if (!variant) return;
    setNonPriceListPrices(variant.prices.filter((p) => !p.price_list));
  }, [variant]);

  if (!nonPriceListPrices) return <div>Loading...</div>;
  return (
    <GridItem label={"Price"}>
      <div className={"flex flex-col gap-y-4"}>
        <div className={"flex gap-x-4"}>
          {nonPriceListPrices.map((p) => (
            <div key={p.id}>
              <VariantRegularPrice
                variant={variant}
                price={p}
                onSave={onSave}
              />
            </div>
          ))}
        </div>
        <div>
          <VariantPricing
            onUpdate={() => {
              deleteStoreProductCache(variant.product_id);
              if (onSave) {
                onSave();
              }
            }}
            variant={variant}
          />
        </div>
      </div>
    </GridItem>
  );
}
