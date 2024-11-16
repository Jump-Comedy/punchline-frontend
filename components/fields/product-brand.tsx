import GridItem from "@components/grid-item";
import * as React from "react";
import useUpdateProductAttribute, {
  UpdateProductAttributeComponentProps,
} from "@hooks/update-product-attribute";
import { EditableField } from "@components/forms/editable-field";
import { SelectInput } from "@components/forms/select-input";
import useBrands from "@hooks/brands";

export default function ProductBrand({
  product,
  onSave,
}: UpdateProductAttributeComponentProps) {
  const { updateProductAttribute } = useUpdateProductAttribute({
    product_id: product.id,
    onSave,
  });

  const { brands } = useBrands();

  if (!brands) return <></>;
  return (
    <>
      {brands.length > 1 && (
        <GridItem label={"Brand"} tooltip={"The brand for this item."}>
          <EditableField
            initialValues={{
              name: "brand",
              value: product.brand?.id,
            }}
            emptyDisplay={"No Brand Assigned"}
            onSave={updateProductAttribute}
            display={product.brand?.name}
          >
            {(props: any) => (
              <SelectInput
                label="Brand"
                name="value"
                optionDisplayField="name"
                optionValueField="id"
                defaultDisplay="Select a Brand"
                options={brands}
              />
            )}
          </EditableField>
        </GridItem>
      )}
    </>
  );
}
