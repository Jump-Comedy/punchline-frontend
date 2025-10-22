import { AppDispatch } from "../store/store";
import Medusa from "@medusajs/medusa-js";
import { addError, clearMessages } from "../store/messages-slice";
import { imageWidthAndHeight } from "./image-dimensions";
import { scrollToTop } from "./scroll-to-top";

export interface HasThumbnail {
  thumbnail: string;
}
export const validateImage = async (
  dispatch: AppDispatch,
  medusa: Medusa,
  values: HasThumbnail,
) => {
  dispatch(clearMessages());
  if (!(typeof values.thumbnail === "string") && values.thumbnail !== null) {
    const imageDimensions = await imageWidthAndHeight(values.thumbnail);
    if (
      imageDimensions.width !== imageDimensions.height ||
      imageDimensions.width < 400
    ) {
      dispatch(
        addError(
          `Image must be square and at least 400x400 - you uploaded ${imageDimensions.width}x${imageDimensions.height}`,
        ),
      );
      scrollToTop();
      return false;
    }
    const imageResult = await medusa.admin.uploads.create(values.thumbnail);
    if (imageResult.uploads && imageResult.uploads.length !== 0) {
      const result = imageResult.uploads[0].url;
      if (result.startsWith("https://")) {
        values.thumbnail = result;
      } else {
        values.thumbnail = `https://${result}`;
      }
    }
  }
  return true;
};

export const uploadImage = async (medusa: Medusa, values: HasThumbnail) => {
  if (!(typeof values.thumbnail === "string") && values.thumbnail !== null) {
    const imageResult = await medusa.admin.uploads.create(values.thumbnail);
    if (imageResult.uploads && imageResult.uploads.length !== 0) {
      const result = imageResult.uploads[0].url;
      if (result.startsWith("https://")) {
        values.thumbnail = result;
      } else {
        values.thumbnail = `https://${result}`;
      }
      return values.thumbnail
    }
  }
};
