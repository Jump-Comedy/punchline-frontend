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
      label={"Poster"}
      value={product.thumbnail as string}
      onSave={async (url: string) => {
        await updateProductAttribute({ name: "thumbnail", value: url });
      }}
    >
    <div className="flex items-center gap-x-2">
        <div>
          <img className="h-8" src="https://cdn-icons-png.flaticon.com/512/10786/10786066.png"/>
        </div>
        <div>
            <a className="link" href={createLiveViewUrl(`/live/admin/products/${product.id}/images`)}>Add multiple images</a>.
        </div>
      </div>
    </Picture>
    
  );
}
