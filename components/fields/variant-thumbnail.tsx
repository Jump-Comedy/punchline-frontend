import { EditableField } from "@components/forms/editable-field";
import Image from "next/image";
import SingleImageUploadAndDisplay from "@components/linktree/single-image-upload-and-display";
import toast from "react-hot-toast";
import GridItem from "@components/grid-item";
import * as React from "react";
import { ProductVariant } from "@models/models";
import useUpdateVariantAttribute from "@hooks/update-variant-attribute";
import { FaXmark } from "react-icons/fa6";

export default function VariantThumbnail({
  variant,
  onSave,
}: {
  variant: ProductVariant;
  onSave: () => void;
}) {
  const { saveVariantAttribute } = useUpdateVariantAttribute({
    variant_id: variant.id,
    onSave,
  });
  return (
    <GridItem label={"Custom Poster"}>
      <EditableField
        initialValues={{
          name: "thumbnail",
          value: variant.thumbnail,
          thumbnail: variant.thumbnail,
        }}
        onSave={saveVariantAttribute}
        display={
          variant.thumbnail ? (
            <div className={"flex gap-x-2 items-center"}>
              <div className="avatar">
                <div className="w-16 rounded">
                  <Image
                    height={200}
                    width={200}
                    src={variant.thumbnail as string}
                    alt={"Thumbnail"}
                  />
                </div>
              </div>
              <div>
                <button
                  type={"button"}
                  onClick={async () =>
                    await saveVariantAttribute({
                      value: null,
                      name: "thumbnail",
                    })
                  }
                >
                  <FaXmark className={"text-lg text-red-600"} />
                </button>
              </div>
            </div>
          ) : (
            "None, Main Poster is used"
          )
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
