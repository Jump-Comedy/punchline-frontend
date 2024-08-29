import { EditableField } from "@components/forms/editable-field";
import GridItem from "@components/grid-item";
import * as React from "react";
import useUpdateProductAttribute, {
  UpdateProductAttributeComponentProps,
} from "@hooks/update-product-attribute";
import { TextInput } from "@components/forms/text-input";

export default function ProductTitle({
  product,
  onSave,
}: UpdateProductAttributeComponentProps) {
  const { updateProductAttribute } = useUpdateProductAttribute({
    product_id: product.id,
    onSave,
  });
  return (
    <GridItem label={"Title"}>
      <EditableField
        initialValues={{ name: "title", value: product.title }}
        onSave={updateProductAttribute}
        display={product.title}
      >
        {(props: any) => (
          <TextInput label="Event Title" name="value" type="text" />
        )}
      </EditableField>
    </GridItem>
  );
}
