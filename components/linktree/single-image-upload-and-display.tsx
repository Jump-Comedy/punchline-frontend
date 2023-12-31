import {FaImage, FaUpload} from "react-icons/fa";
import {FileInput} from "../forms/file-input";
import {uploadImage} from "../../utils/validate-image";
import React from "react";
import {useMedusa} from "../../hooks/medusa";
import {FormikProps} from "formik";
import Image from "next/image";

export default function SingleImageUploadAndDisplay({formProps}: {formProps: FormikProps<any>}) {
    const {medusa} = useMedusa()
    return <div className={"flex items-center gap-x-4 pt-10"}>
        <div>{(formProps.values.thumbnail && ((typeof formProps.values.thumbnail) === 'string')) ? <Image src={formProps.values.thumbnail} alt={"Image URL"} width={300} height={300}/> : <FaImage className={"text-7xl"}/>}</div>
        <div>
            <label className={"hover:cursor-pointer flex gap-x-2 bg-gray-300 rounded p-2"} htmlFor={"file-upload"}>
                <div><FaUpload className={"text-2xl"} /></div>
                <div>{formProps.values.thumbnail ? 'Change Image' : 'Add Image'}</div>
            </label>
            <FileInput id={"file-upload"} name="thumbnail"
                       onPostChange={ async (file: any) => {
                           const thumbnail = await uploadImage(medusa, {thumbnail: file})
                           formProps.setFieldValue("thumbnail", thumbnail)
                       }}
                       className="hidden file-input file-input-sm  file-input-bordered"/>
        </div>
    </div>
}
