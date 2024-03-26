import ImageUploader from "../image-uploader";
import React, {useState} from "react";
import {useGetMetaAdCreativesQuery} from "../../store/adsSlice";
import Image from "next/image";

export default function AdsImageUploader({adPlatformAccountId}: {adPlatformAccountId: string}) {

    const {data: metaAdCreatives, refetch: metaAdCreativesRefresh} = useGetMetaAdCreativesQuery(adPlatformAccountId)
    const onSelect = (result: {url: string}) => {
        console.log("result is ", result)
        metaAdCreativesRefresh()
        // upload to facebook
        // refresh ad cratives
    }
    if (!metaAdCreatives) return <div>Loading...</div>
    return <div>
        <ImageUploader selectOnUpload={true} hideGallery={true} onClose={() => undefined} onSelect={onSelect}/>
        <div>
            {metaAdCreatives.data.map((ac: any) => <div key={ac.id}>
                <Image src={ac.thumbnail_url} alt={"Thumbnail"} width={65} height={65}/>
            </div>)}
        </div>

    </div>
}

