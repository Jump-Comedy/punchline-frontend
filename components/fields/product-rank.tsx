import { EditableField } from "@components/forms/editable-field";
import GridItem from "@components/grid-item";
import * as React from "react";
import useUpdateProductAttribute, {
  UpdateProductAttributeComponentProps,
} from "@hooks/update-product-attribute";
import { TextInput } from "@components/forms/text-input";

export default function ProductRank({
  product,
  onSave,
}: UpdateProductAttributeComponentProps) {
  const { updateProductAttribute } = useUpdateProductAttribute({
    product_id: product.id,
    onSave,
  });
  return (
    <GridItem label={"Rank"}>
      <EditableField
        initialValues={{ name: "rank", value: product.rank }}
        onSave={updateProductAttribute}
        display={product.rank}
        emptyDisplay={"No rank specified"}
      >
        {(props: any) => <TextInput label="Rank" name="value" type="text" />}
      </EditableField>
    </GridItem>
  );
}
