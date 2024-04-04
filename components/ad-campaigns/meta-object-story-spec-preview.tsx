import React from "react";
import {useGetMetaObjectStorySpecPreviewMutation, useLazyGetMetaAdPreviewQuery} from "@store/adsSlice";
import {MetaPreview} from "@components/ad-campaigns/meta-preview";

export function MetaObjectStorySpecPreview({params}: {params: any}) {
    const [getMetaObjectStorySpecPreview] = useGetMetaObjectStorySpecPreviewMutation()

    const loader = async (format: string) => {
        return await getMetaObjectStorySpecPreview({
            ...params,
            ad_format: format,
        }).unwrap()
    }

    return <MetaPreview previewLoader={loader}/>
}
