import {toast} from "react-toastify";
import {toastOptions} from "../utils/toast-options";
import SingleImageUploadAndDisplay from "./linktree/single-image-upload-and-display";
import * as React from "react";
import {FormikProps} from "formik";
import {useUpdateProductThumbnailMutation} from "../store/apiSlice";

export default function UpdateProductThumbnail({formProps}: {formProps: FormikProps<any>}) {
    const [updateProductThumbnail] = useUpdateProductThumbnailMutation()

    return <SingleImageUploadAndDisplay formProps={formProps}
                                        validateSquare={true}
                                        instructions={<div className={"text-xs text-gray-500"}><span className={"font-bold"}>Must be square</span> and at least 400 pixels in width and height</div>}
                                        layout={"vertical"}
                                        onValidationFailed={(e: any) => {
                                            toast.warning(e.message, {...toastOptions, autoClose: 2000})
                                        }}
                                        onSuccessfulUpload={async (thumbnail: string) => {
                                            if (formProps.initialValues.id) {
                                                try {
                                                    await updateProductThumbnail({thumbnail, productId: formProps.initialValues.id}).unwrap()
                                                } catch (e: any) {
                                                    toast.warning(e.message, toastOptions)
                                                }
                                            }
                                        }}/>
}
