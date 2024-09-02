import GridItem from "@components/grid-item";
import * as React from "react";
import EditableToggleField from "@components/forms/editable-toggle-field";
import useUpdateVariantAttribute from "@hooks/update-variant-attribute";
import { ProductVariant } from "@models/models";
import VariantInventory from "@components/fields/variant-inventory";

export default function ProductPassInventory({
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
    <GridItem label={"Inventory"}>
      <div className={"flex gap-x-4"}>
        <div>
          <EditableToggleField
            defaultChecked={variant.manage_inventory}
            offText={"Unlimited passes can be sold"}
            onText={"Passes are limited"}
            onValue={true}
            offValue={false}
            onSave={async (value: string) => {
              await saveVariantAttribute({ name: "manage_inventory", value });
            }}
          />
        </div>
        <div>
          <VariantInventory variant={variant} onSave={onSave} />
        </div>
      </div>
    </GridItem>
  );
}
