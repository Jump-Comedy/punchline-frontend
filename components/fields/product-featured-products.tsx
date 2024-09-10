import GridItem from "@components/grid-item";
import { EditableField } from "@components/forms/editable-field";
import ProductSelector from "@components/product-selector";
import * as React from "react";
import useUpdateProductAttribute, {
  UpdateProductAttributeComponentProps,
} from "@hooks/update-product-attribute";

export default function ProductFeaturedProducts({
  product,
  onSave,
}: UpdateProductAttributeComponentProps) {
  const { updateProductAttribute } = useUpdateProductAttribute({
    product_id: product.id,
    onSave,
  });
  return (
    <GridItem
      label={"Featured Products"}
      tooltip={
        "These items appear on the page right under the 'Add to Cart' button. Use this to highlight other things that the customer might be interested in, e.g. Gift Cards or Passes"
      }
    >
      <EditableField
        initialValues={{
          name: "featured_products",
        }}
        onSave={updateProductAttribute}
        display={
          product.featured_products.length === 0
            ? "None"
            : product.featured_products
                .map((p) => p.featured_product.title)
                .join(", ")
        }
      >
        {(props: any) => (
          <ProductSelector
            defaultValue={product.featured_products.map(
              (fp) => fp.featured_product,
            )}
            onChange={(values: any[]) => {
              props.setFieldValue(
                "value",
                values.map((v) => v.id),
              );
            }}
          />
        )}
      </EditableField>
    </GridItem>
  );
}
