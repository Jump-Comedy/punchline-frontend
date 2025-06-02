import * as React from "react";
import useUpdateProductAttribute, {
  UpdateProductAttributeComponentProps,
} from "@hooks/update-product-attribute";
import Picture from "@components/fields/picture";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function ProductThumbnail({
  product,
  onSave,
}: UpdateProductAttributeComponentProps) {
  const { createLiveViewUrl } = useLiveViewUrl();
  const { updateProductAttribute } = useUpdateProductAttribute({
    product_id: product.id,
    onSave,
  });
  if (!createLiveViewUrl) return <div>Loading...</div>;
  return (
    <Picture
      label={"Main Poster Image"}
      value={product.thumbnail as string}
      onSave={async (url: string) => {
        await updateProductAttribute({ name: "thumbnail", value: url });
      }}
    />
  );
}
