import { EditableField } from "@components/forms/editable-field";
import { formatMoneyAmount } from "@utils/price";
import * as React from "react";
import useUpdateVariantAttribute from "@hooks/update-variant-attribute";
import { ProductVariant } from "@models/models";
import { MoneyAmount } from "@medusajs/medusa";
import PriceInput from "@components/forms/price-input";

export default function VariantRegularPrice({
  variant,
  price,
  onSave,
}: {
  variant: ProductVariant;
  price: MoneyAmount;
  onSave?: () => void;
}) {
  const { saveVariantAttribute } = useUpdateVariantAttribute({
    variant_id: variant.id,
    onSave,
  });
  return (
    <EditableField
      initialValues={{
        value: "",
        currency_code: price.currency_code,
        amount: Number(price.amount) / 100,
        name: "regular_price",
        price_id: price.id,
      }}
      onSave={async (values) => {
        await saveVariantAttribute({
          name: "regular_price",
          value: JSON.stringify({
            id: values.price_id,
            amount: Number(values.amount) * 100,
            currency_code: values.currency_code,
          }),
        });
      }}
      display={
        <div className="p-1 text-xs text-black bg-gray-300 rounded">
          {formatMoneyAmount(price)}
        </div>
      }
    >
      {(props: any) => <PriceInput />}
    </EditableField>
  );
}
