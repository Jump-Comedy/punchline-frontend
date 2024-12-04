import * as React from "react";
import useUpdateProductAttribute, {
  UpdateProductAttributeComponentProps,
} from "@hooks/update-product-attribute";
import Picture from "@components/fields/picture";

export default function ProductThumbnail({
  product,
  onSave,
}: UpdateProductAttributeComponentProps) {
  const { updateProductAttribute } = useUpdateProductAttribute({
    product_id: product.id,
    onSave,
  });
  return (
    <Picture
      label={"Poster"}
      validate_square={true}
      value={product.thumbnail as string}
      onSave={async (url: string) => {
        await updateProductAttribute({ name: "thumbnail", value: url });
      }}
    />
  );
}
