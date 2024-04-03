import React, {useState} from "react";
import {useCreateMetaAdCreativeMutation, useGetMetaPagesQuery} from "../../store/adsSlice";
import {Form, Formik} from "formik";
import {TextInput} from "../forms/text-input";
import {useToastErrorHandler} from "@hooks/toast-error-handler";
import {SelectInput} from "../forms/select-input";
import ImageUploader from "@components/image-uploader";
import Image from "next/image"

export default function AdsImageUploader({adPlatformAccountId, onCreate, onClose}: {adPlatformAccountId: number, onCreate: (adCreative: any) => void, onClose: () => void}) {

    const {data: metaPages} = useGetMetaPagesQuery(adPlatformAccountId)
    const [createMetaAdCreative] = useCreateMetaAdCreativeMutation()
    const [newImage, setNewImage] = useState("")
    const onImageSelect = (result: {url: string}) => {
        setNewImage(result.url)
    }
    const createAdCreative = useToastErrorHandler(async (values: {
        link: string,
        message: string,
        meta_page_id: string
        name: string
    }) => {
        const payload = {
            ...values,
            ad_platform_account_id: adPlatformAccountId,
            image_url: newImage
        }
        const result = await createMetaAdCreative(payload).unwrap()
        onCreate(result)
        onClose()
    })
    if (!metaPages) return <div>Loading...</div>
    return <div className={"flex flex-col gap-2"}>
        <Formik initialValues={ {name: "", message: "", link: "", meta_page_id: metaPages.data[0].id} } onSubmit={createAdCreative}>
            <Form className={"flex flex-col gap-y-2 max-w-lg p-2 rounded-xl"}>
            <div className={"font-bold"}>Add New</div>
            <SelectInput label={"Select Page"}
                         options={metaPages.data} name={"meta_page_id"}
                         optionValueField={"id"} optionDisplayField={"name"}/>

            <TextInput name={"name"} label={"Name"} placeholder={"For your reference"}/>
            <TextInput name={"link"} label={"Link"}/>
            <TextInput name={"message"} label={"Message"}/>
            <div className={"flex gap-x-2 items-center justify-between"}>
                <ImageUploader hideCancelButton={true}  uploadButtonText={"Select Image for Ad"} selectOnUpload={true} hideGallery={true} onClose={() => undefined}
                               onSelect={onImageSelect}/>
                <div>
                    {newImage && <Image src={newImage} alt={"New Image"} width={65} height={65}/>}
                </div>
            </div>
            <div className={"flex justify-end gap-x-2"}>
                <button className={"btn"} type={"button"} onClick={() => onClose()}>Cancel</button>
                <button className={"btn btn-primary"}>Create Ad Creative</button>
            </div>

        </Form></Formik>
    </div>
}

