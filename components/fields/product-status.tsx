import GridItem from "@components/grid-item";
import * as React from "react";
import useUpdateProductAttribute, {
  UpdateProductAttributeComponentProps,
} from "@hooks/update-product-attribute";
import EditableToggleField from "@components/forms/editable-toggle-field";

export default function ProductStatus({
  product,
  onSave,
}: UpdateProductAttributeComponentProps) {
  const { updateProductAttribute } = useUpdateProductAttribute({
    product_id: product.id,
    onSave,
  });
  return (
    <GridItem label={"Status"}>
      <EditableToggleField
        defaultChecked={product.status === "published"}
        offValue={"draft"}
        onValue={"published"}
        onText={"Event is published"}
        offText={"Event is in draft"}
        onSave={async (value: string) => {
          await updateProductAttribute({ name: "status", value });
        }}
      />
    </GridItem>
  );
}
