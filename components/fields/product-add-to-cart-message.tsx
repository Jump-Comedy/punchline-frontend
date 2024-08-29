import GridItem from "@components/grid-item";
import * as React from "react";
import useUpdateProductAttribute, {
  UpdateProductAttributeComponentProps,
} from "@hooks/update-product-attribute";
import { EditableField } from "@components/forms/editable-field";
import { TextInput } from "@components/forms/text-input";

export default function ProductAddToCartMessage({
  product,
  onSave,
}: UpdateProductAttributeComponentProps) {
  const { updateProductAttribute } = useUpdateProductAttribute({
    product_id: product.id,
    onSave,
  });
  return (
    <GridItem
      label={"Add to Cart Message"}
      tooltip={
        "The customer is shown this message when they add this event to their cart. They have to acknowledge they saw this message before it can be added to cart. Use it for things you REALLY want the customer to read before buying."
      }
    >
      <EditableField
        initialValues={{
          name: "add_to_cart_message",
          value: product.add_to_cart_message,
        }}
        onSave={updateProductAttribute}
        display={product.add_to_cart_message}
        emptyDisplay={"None"}
      >
        {(props: any) => (
          <TextInput
            textarea={true}
            name="value"
            label={"Add to Cart Message"}
            placeholder={
              "This message is displayed in a popup when hitting the Add To Cart button. Leave blank to avoid showing this."
            }
          />
        )}
      </EditableField>
    </GridItem>
  );
}
