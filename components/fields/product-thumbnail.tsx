import { EditableField } from "@components/forms/editable-field";
import Image from "next/image";
import SingleImageUploadAndDisplay from "@components/linktree/single-image-upload-and-display";
import toast from "react-hot-toast";
import GridItem from "@components/grid-item";
import * as React from "react";
import useUpdateProductAttribute, {
  UpdateProductAttributeComponentProps,
} from "@hooks/update-product-attribute";

export default function ProductThumbnail({
  product,
  onSave,
}: UpdateProductAttributeComponentProps) {
  const { updateProductAttribute } = useUpdateProductAttribute({
    product_id: product.id,
    onSave,
  });
  return (
    <GridItem label={"Poster"}>
      <EditableField
        initialValues={{
          name: "thumbnail",
          value: product.thumbnail,
          thumbnail: product.thumbnail,
        }}
        onSave={updateProductAttribute}
        display={
          <div className="avatar">
            <div className="w-16 rounded">
              <Image
                height={200}
                width={200}
                src={product.thumbnail as string}
                alt={product.title}
              />
            </div>
          </div>
        }
      >
        {(props: any) => (
          <div>
            <SingleImageUploadAndDisplay
              formProps={props}
              validateSquare={true}
              instructions={
                <div className={"text-xs text-gray-500"}>
                  <span className={"font-bold"}>Must be square</span> and at
                  least 400 pixels in width and height
                </div>
              }
              layout={"vertical"}
              onValidationFailed={(e: any) => {
                toast.error(e.message);
              }}
              onSuccessfulUpload={async (thumbnail: string) => {
                if (thumbnail) {
                  props.setFieldValue("value", thumbnail);
                }
              }}
            />
          </div>
        )}
      </EditableField>
    </GridItem>
  );
}
