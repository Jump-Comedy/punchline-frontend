import { EditableField } from "@components/forms/editable-field";
import GridItem from "@components/grid-item";
import * as React from "react";
import useUpdateProductAttribute, {
  UpdateProductAttributeComponentProps,
} from "@hooks/update-product-attribute";
import { TextInput } from "@components/forms/text-input";

export default function ProductPassUsageLimit({
  product,
  onSave,
}: UpdateProductAttributeComponentProps) {
  const { updateProductAttribute } = useUpdateProductAttribute({
    product_id: product.id,
    onSave,
  });
  return (
    <GridItem
      label={"Pass Usage Limit"}
      tooltip={
        "Limits how many times this pass can be applied. If left blank, it can be applied unlimited times."
      }
    >
      <EditableField
        initialValues={{
          name: "pass_usage_limit",
          value: product.pass_usage_limit,
        }}
        onSave={updateProductAttribute}
        display={product.pass_usage_limit}
        emptyDisplay={"Can be applied unlimited times"}
      >
        {(props: any) => (
          <TextInput label="Pass Usage Limit" name="value" type="text" />
        )}
      </EditableField>
    </GridItem>
  );
}
