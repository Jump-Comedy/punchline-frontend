import ImageUploader from "../image-uploader";
import React, {useState} from "react";
import {useCreateMetaAdCreativeMutation, useGetMetaAdCreativesQuery, useGetMetaPagesQuery} from "../../store/adsSlice";
import Image from "next/image";
import {Form, Formik} from "formik";
import {TextInput} from "../forms/text-input";
import {useToastErrorHandler} from "../../hooks/toast-error-handler";
import {SelectInput} from "../forms/select-input";
import MetaAdCreative from "./meta-ad-creative";

export default function AdsImageUploader({adPlatformAccountId, onSelect}: {adPlatformAccountId: string, onSelect: (adCreative: any) => void}) {

    const {data: metaAdCreatives, refetch: metaAdCreativesRefresh} = useGetMetaAdCreativesQuery(adPlatformAccountId)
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
        metaAdCreativesRefresh()

    })
    if (!metaAdCreatives || !metaPages) return <div>Loading...</div>
    return <div className={"flex flex-col gap-2"}>
        <Formik initialValues={ {name: "", message: "", link: "", meta_page_id: metaPages.data[0].id} } onSubmit={createAdCreative}><Form className={"bg-gray-100 flex flex-col gap-y-2 max-w-lg p-2 rounded-xl"}>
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
                <div>
                    <button className={"btn btn-primary"}>Create Ad Creative</button>
                </div>
            </div>
        </Form></Formik>

        <div className={"flex gap-x-2"}>
            {metaAdCreatives.data.map((ac: any) => <div className={"flex flex-col p-2 bg-gray-100 rounded-xl"} key={ac.id}>
                <MetaAdCreative adCreative={ac}/>
                <div><button onClick={() => onSelect(ac)}>Select</button> </div>
            </div>)}
        </div>

    </div>
}

