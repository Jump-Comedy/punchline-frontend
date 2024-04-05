import { FaImage, FaSpinner, FaUpload } from "react-icons/fa";
import { FileInput } from "../forms/file-input";
import { uploadImage } from "../../utils/validate-image";
import React, { useState } from "react";
import { useMedusa } from "../../hooks/medusa";
import { FormikProps } from "formik";
import Image from "next/image";
import { toast, ToastContainer } from "react-toastify";
import { toastOptions } from "../../utils/toast-options";

type SingleImageUploadAndDisplayProps = {
  formProps: FormikProps<any>;
  display?: "rectangle" | "circle";
  layout?: "vertical" | "horizontal";
  onSuccessfulUpload?: (thumbnail: string) => Promise<void>;
  instructions?: string | React.ReactNode;
  addImageText?: string;
  updateImageText?: string;
  validateSquare?: boolean;
  onValidationFailed?: (e: Error) => void;
  name?: string;
};
export default function SingleImageUploadAndDisplay({
  name,
  instructions,
  layout,
  onValidationFailed,
  validateSquare,
  addImageText,
  updateImageText,
  onSuccessfulUpload,
  formProps,
  display,
}: SingleImageUploadAndDisplayProps) {
  const { medusa } = useMedusa();
  const [uploading, setUploading] = useState(false);
  const [fieldName, setFieldName] = useState(name ? name : "thumbnail");
  return (
    <div>
      {uploading ? (
        <div className={"flex items-center justify-center h-24"}>
          <FaSpinner className={"fa-spin h-16 w-16"} />
        </div>
      ) : (
        <div
          className={`flex ${!layout || layout === "horizontal" ? "flex-row gap-x-4" : "flex-col gap-y-4"} items-center pt-6`}
        >
          <div>
            {formProps.values[fieldName] &&
            typeof formProps.values[fieldName] === "string" ? (
              <>
                {(!display || display === "rectangle") && (
                  <>
                    {!formProps.values[fieldName].endsWith("mp4") && (
                      <Image
                        src={formProps.values[fieldName]}
                        alt={"Image URL"}
                        width={300}
                        height={300}
                      />
                    )}
                    {formProps.values[fieldName].endsWith("mp4") && (
                      <video width={"320"} height={"240"} controls>
                        <source
                          src={formProps.values[fieldName]}
                          type={"video/mp4"}
                        />
                      </video>
                    )}
                  </>
                )}
                {display === "circle" && (
                  <div className="avatar">
                    <div className="w-16 rounded-full">
                      <Image
                        src={formProps.values[fieldName]}
                        className={""}
                        alt={"Image URL"}
                        width={300}
                        height={300}
                      />
                    </div>
                  </div>
                )}
              </>
            ) : (
              <FaImage className={"text-7xl"} />
            )}
          </div>
          <div>
            <label
              className={
                "hover:cursor-pointer flex flex-col gap-y-2 items-center"
              }
            >
              <div
                className={"flex gap-x-2 bg-gray-300 rounded p-2 items-center"}
              >
                <div>
                  <FaUpload className={"text-2xl"} />
                </div>
                <div>
                  {formProps.values[fieldName]
                    ? updateImageText
                      ? updateImageText
                      : "Change Image"
                    : addImageText
                      ? addImageText
                      : ""}
                </div>

                <FileInput
                  name={fieldName}
                  validateSquare={validateSquare}
                  onValidationFailed={(e: any) => {
                    if (onValidationFailed) {
                      onValidationFailed(e);
                    } else {
                      console.log("Error during upload image", e);
                    }
                  }}
                  onPostChange={async (file: any) => {
                    try {
                      setUploading(true);
                      const thumbnail = await uploadImage(medusa, {
                        thumbnail: file,
                      });
                      formProps.setFieldValue(fieldName, thumbnail);
                      if (onSuccessfulUpload && thumbnail) {
                        setTimeout(
                          async () =>
                            await onSuccessfulUpload(thumbnail as string),
                          300,
                        );
                      }
                      setUploading(false);
                    } catch (e: any) {
                      toast.warning(
                        "Problem uploading " + e.message,
                        toastOptions,
                      );
                      setUploading(false);
                    }
                  }}
                  className="hidden file-input file-input-sm file-input-bordered"
                />
              </div>
              {instructions && <div>{instructions}</div>}
            </label>
          </div>
          <ToastContainer />
        </div>
      )}
    </div>
  );
}
