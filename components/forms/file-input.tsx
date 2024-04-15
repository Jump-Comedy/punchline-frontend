import React from "react";
import { useFormikContext } from "formik";
import { imageWidthAndHeight } from "../../utils/image-dimensions";

export const FileInput = ({ label, ...props }: any) => {
  const formik = useFormikContext();
  return (
    <>
      {label && (
        <label className="label">
          <span className="label-text">{label}</span>
        </label>
      )}
      <input
        type="file"
        {...props}
        onChange={async (event) => {
          if (
            event.currentTarget.files !== null &&
            event.currentTarget.files.length !== 0
          ) {
            const file = (event.currentTarget.files as FileList)[0];
            if (props.validateSquare) {
              const imageDimensions = await imageWidthAndHeight(file);
              if (
                imageDimensions.width !== imageDimensions.height ||
                imageDimensions.width < 400
              ) {
                if (props.onValidationFailed) {
                  props.onValidationFailed(
                    new Error(
                      `Image must be a square and at least 400 pixels in width and height. You uploaded ${imageDimensions.width} x ${imageDimensions.height}`,
                    ),
                  );
                }
                return;
              }
            }
            formik.setFieldValue(props.name, file);
            if (props.onPostChange) {
              props.onPostChange(file);
            }
          }
        }}
      />
    </>
  );
};
