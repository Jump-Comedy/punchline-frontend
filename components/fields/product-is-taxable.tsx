import GridItem from "@components/grid-item";
import * as React from "react";
import useUpdateProductAttribute, {
  UpdateProductAttributeComponentProps,
} from "@hooks/update-product-attribute";
import EditableToggleField from "@components/forms/editable-toggle-field";

export default function ProductIsTaxable({
  product,
  onSave,
}: UpdateProductAttributeComponentProps) {
  const { updateProductAttribute } = useUpdateProductAttribute({
    product_id: product.id,
    onSave,
  });
  return (
    <GridItem label={"Tax"}>
      <EditableToggleField
        defaultChecked={product.isTaxable}
        offValue={false}
        onValue={true}
        onText={"Tax is charged"}
        offText={"Tax is not charged"}
        onSave={async (value: string) => {
          await updateProductAttribute({ name: "is_taxable", value });
        }}
      />
    </GridItem>
  );
}
