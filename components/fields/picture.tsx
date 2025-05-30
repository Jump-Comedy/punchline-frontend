import GridItem from "@components/grid-item";
import { EditableField } from "@components/forms/editable-field";
import Image from "next/image";
import SingleImageUploadAndDisplay from "@components/linktree/single-image-upload-and-display";
import toast from "react-hot-toast";
import * as React from "react";
import { FaX } from "react-icons/fa6";

type PictureProps = {
  label: string;
  value: string;
  onSave: (url: string) => Promise<void>;
  onRemove?: () => Promise<void>;
  validate_square?: boolean;
  children?: React.ReactNode;
};
export default function Picture({
  validate_square,
  onRemove,
  label,
  value,
  onSave,
  children,
}: PictureProps) {
  return (
    <GridItem label={label}>
      <EditableField
        initialValues={{
          picture: value,
        }}
        onSave={async (values: { picture: string }) => onSave(values.picture)}
        display={
          <div className={"flex gap-x-2"}>
            {value && (
              <div className="avatar">
                <div className="w-16 rounded">
                  <Image height={200} width={200} src={value} alt={label} />
                </div>
              </div>
            )}
            {value && onRemove && (
              <div className={"flex items-center"}>
                <button type={"button"} onClick={() => onRemove()}>
                  <FaX className={"text-red-600"} />
                </button>
              </div>
            )}
            {!value && "No image exists"}
            {children && <div className="flex items-center">{children}</div>}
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
