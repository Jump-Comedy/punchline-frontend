import { EditableField } from "@components/forms/editable-field";
import { TextInput } from "@components/forms/text-input";
import * as React from "react";
import { ProductVariant } from "@models/models";
import useUpdateVariantAttribute from "@hooks/update-variant-attribute";

export default function VariantInventory({
  variant,
  onSave,
}: {
  variant: ProductVariant;
  onSave: () => void;
}) {
  const { saveVariantAttribute } = useUpdateVariantAttribute({
    variant_id: variant.id,
    onSave,
  });
  return (
    <EditableField
      initialValues={{
        name: "inventory_quantity",
        value: variant.inventory_quantity + variant.ticketsSoldCount,
        variant_id: variant.id,
      }}
      onSave={saveVariantAttribute}
      valueType={"integer"}
      display={
        <div>
          Sold {variant.ticketsSoldCount} of{" "}
          {variant.manage_inventory ? (
            <span>{variant.inventory_quantity + variant.ticketsSoldCount}</span>
          ) : (
            <span>Unlimited</span>
          )}
        </div>
      }
    >
      {(props: any) => (
        <div className={"w-32"}>
          <TextInput name={"value"} label={"Total Inventory"} />
        </div>
      )}
    </EditableField>
  );
}
