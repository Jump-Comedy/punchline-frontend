import GridItem from "@components/grid-item";
import { EditableField } from "@components/forms/editable-field";
import { formatMoneyAmount } from "@utils/price";
import CurrencyField from "@components/forms/currency-field";
import { TextInput } from "@components/forms/text-input";
import VariantPricing from "@components/variant-pricing";
import * as React from "react";
import { useDeleteStoreProductCacheMutation } from "@store/apiSlice";
import { useEffect, useState } from "react";
import { MoneyAmount } from "@medusajs/medusa";
import { ProductVariant } from "@models/models";
import useUpdateVariantAttribute from "@hooks/update-variant-attribute";

export default function VariantPrice({
  variant,
  onSave,
}: {
  variant: ProductVariant;
  onSave?: () => void;
}) {
  const [deleteStoreProductCache] = useDeleteStoreProductCacheMutation();
  const [nonPriceListPrices, setNonPriceListPrices] = useState<MoneyAmount[]>();
  const { saveVariantAttribute } = useUpdateVariantAttribute({
    variant_id: variant.id,
    onSave,
  });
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
              <EditableField
                initialValues={{
                  value: "",
                  currencyCode: p.currency_code,
                  amount: Number(p.amount) / 100,
                  name: "regular_price",
                  price_id: p.id,
                }}
                onSave={async (values) => {
                  await saveVariantAttribute({
                    name: "regular_price",
                    value: JSON.stringify({
                      id: values.price_id,
                      amount: Number(values.amount) * 100,
                      currency_code: values.currencyCode,
                    }),
                  });
                }}
                display={
                  <div className="p-1 text-xs text-black bg-gray-300 rounded">
                    {formatMoneyAmount(p)}
                  </div>
                }
              >
                {(props: any) => (
                  <div className={"flex flex-col gap-2"}>
                    <div>
                      <CurrencyField />
                    </div>
                    <div className={"w-44"}>
                      <TextInput name={"amount"} label={"Price"} />
                    </div>
                  </div>
                )}
              </EditableField>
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
