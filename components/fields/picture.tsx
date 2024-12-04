import GridItem from "@components/grid-item";
import { EditableField } from "@components/forms/editable-field";
import Image from "next/image";
import SingleImageUploadAndDisplay from "@components/linktree/single-image-upload-and-display";
import toast from "react-hot-toast";
import * as React from "react";

type PictureProps = {
  label: string;
  value: string;
  onSave: (url: string) => Promise<void>;
  validate_square?: boolean;
};
export default function Picture({
  validate_square,
  label,
  value,
  onSave,
}: PictureProps) {
  return (
    <GridItem label={label}>
      <EditableField
        initialValues={{
          picture: value,
        }}
        onSave={async (values: { picture: string }) => onSave(values.picture)}
        display={
          <div className="avatar">
            <div className="w-16 rounded">
              {value && (
                <Image height={200} width={200} src={value} alt={label} />
              )}
            </div>
          </div>
        }
      >
        {(props: any) => (
          <div>
            <SingleImageUploadAndDisplay
              formProps={props}
              name={"picture"}
              validateSquare={validate_square}
              instructions={
                validate_square ? (
                  <div className={"text-xs text-gray-500"}>
                    <span className={"font-bold"}>Must be square</span> and at
                    least 400 pixels in width and height
                  </div>
                ) : (
                  ""
                )
              }
              layout={"vertical"}
              onValidationFailed={(e: any) => {
                toast.error(e.message);
              }}
              onSuccessfulUpload={async (thumbnail: string) => {
                if (thumbnail) {
                  props.setFieldValue("picture", thumbnail);
                }
              }}
            />
          </div>
        )}
      </EditableField>
    </GridItem>
  );
}
