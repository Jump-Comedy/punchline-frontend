import {FaImage, FaUpload} from "react-icons/fa";
import {FileInput} from "../forms/file-input";
import {uploadImage} from "../../utils/validate-image";
import React from "react";
import {useMedusa} from "../../hooks/medusa";
import {FormikProps} from "formik";
import Image from "next/image";

type SingleImageUploadAndDisplayProps = {
    formProps: FormikProps<any>
    display?: "rectangle" | "circle"
    onSuccessfulUpload?: (thumbnail: string) => Promise<void>
    addImageText?: string
    updateImageText?: string
}
export default function SingleImageUploadAndDisplay({addImageText, updateImageText, onSuccessfulUpload, formProps, display}: SingleImageUploadAndDisplayProps) {
    const {medusa} = useMedusa()
    return <div className={"flex items-center gap-x-4 pt-6"}>
        <div>{(formProps.values.thumbnail && ((typeof formProps.values.thumbnail) === 'string')) ?
            <>
                { (!display || display === "rectangle") &&  <Image src={formProps.values.thumbnail} alt={"Image URL"} width={300} height={300}/>}
                { (display === "circle") && <div className="avatar">
                        <div className="w-24 rounded-full">
                            <Image src={formProps.values.thumbnail} className={""} alt={"Image URL"} width={300} height={300}/>
                        </div>
                </div>}
        </>

            : <FaImage className={"text-7xl"}/>}</div>
        <div>
            <label className={"hover:cursor-pointer flex gap-x-2 bg-gray-300 rounded p-2"} htmlFor={"file-upload"}>
                <div><FaUpload className={"text-2xl"} /></div>
                <div>{formProps.values.thumbnail ? (updateImageText ? updateImageText : 'Change Image') : (addImageText ? addImageText : '')}</div>
            </label>
            <FileInput id={"file-upload"} name="thumbnail"
                       onPostChange={ async (file: any) => {
                           const thumbnail = await uploadImage(medusa, {thumbnail: file})
                           formProps.setFieldValue("thumbnail", thumbnail)
                           if (onSuccessfulUpload && thumbnail) {
                               await onSuccessfulUpload(thumbnail)
                           }
                       }}
                       className="hidden file-input file-input-sm  file-input-bordered"/>
        </div>
    </div>
}
