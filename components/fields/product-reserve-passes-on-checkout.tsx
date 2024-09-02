import GridItem from "@components/grid-item";
import * as React from "react";
import useUpdateProductAttribute, {
  UpdateProductAttributeComponentProps,
} from "@hooks/update-product-attribute";
import EditableToggleField from "@components/forms/editable-toggle-field";

export default function ProductReservePassesOnCheckout({
  product,
  onSave,
}: UpdateProductAttributeComponentProps) {
  const { updateProductAttribute } = useUpdateProductAttribute({
    product_id: product.id,
    onSave,
  });
  return (
    <GridItem
      label={"Show Pass Options on Checkout"}
      tooltip={
        "Provide option on checkout to reserve tickets for all eligible shows when purchasing this pass."
      }
    >
      <EditableToggleField
        defaultChecked={product.reservation_option_on_checkout}
        offValue={false}
        onValue={true}
        onText={"Events which they can reserve are shown after checkout."}
        onSave={async (value: string) => {
          await updateProductAttribute({
            name: "reservation_option_on_checkout",
            value,
          });
        }}
      />
    </GridItem>
  );
}
