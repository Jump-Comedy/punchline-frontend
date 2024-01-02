import {FaImage, FaSpinner, FaUpload} from "react-icons/fa";
import {FileInput} from "../forms/file-input";
import {uploadImage} from "../../utils/validate-image";
import React, {useState} from "react";
import {useMedusa} from "../../hooks/medusa";
import {FormikProps} from "formik";
import Image from "next/image";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../utils/toast-options";

type SingleImageUploadAndDisplayProps = {
    formProps: FormikProps<any>
    display?: "rectangle" | "circle"
    onSuccessfulUpload?: (thumbnail: string) => Promise<void>
    addImageText?: string
    updateImageText?: string
}
export default function SingleImageUploadAndDisplay({addImageText, updateImageText, onSuccessfulUpload, formProps, display}: SingleImageUploadAndDisplayProps) {
    const {medusa} = useMedusa()
    const [uploading, setUploading] = useState(false)
    return <div>{uploading ? <div className={"flex items-center justify-center h-24"}><FaSpinner className={"fa-spin h-16 w-16"}/></div> : <div className={"flex items-center gap-x-4 pt-6"}>
        <div>{(formProps.values.thumbnail && ((typeof formProps.values.thumbnail) === 'string')) ?
            <>
                { (!display || display === "rectangle") &&  <Image src={formProps.values.thumbnail} alt={"Image URL"} width={300} height={300}/>}
                { (display === "circle") && <div className="avatar">
                        <div className="w-16 rounded-full">
                            <Image src={formProps.values.thumbnail} className={""} alt={"Image URL"} width={300} height={300}/>
                        </div>
                </div>}
        </>

            : <FaImage className={"text-7xl"}/>}</div>
        <div>
            <label className={"hover:cursor-pointer flex gap-x-2 bg-gray-300 rounded p-2"}>
                <div><FaUpload className={"text-2xl"} /></div>
                <div>{formProps.values.thumbnail ? (updateImageText ? updateImageText : 'Change Image') : (addImageText ? addImageText : '')}</div>

            <FileInput name="thumbnail"
                       onPostChange={ async (file: any) => {
                           try {
                               setUploading(true)
                               const thumbnail = await uploadImage(medusa, {thumbnail: file})
                               formProps.setFieldValue("thumbnail", thumbnail)
                               if (onSuccessfulUpload && thumbnail) {
                                   setTimeout(async () => await onSuccessfulUpload(thumbnail), 300)
                               }
                               setUploading(false)
                           } catch (e: any) {
                               toast.warning("Problem uploading " + e.message, toastOptions)
                               setUploading(false)
                           }
                       }}
                       className="hidden file-input file-input-sm file-input-bordered"/>
            </label>
        </div>
        <ToastContainer/>
    </div>}</div>
}
