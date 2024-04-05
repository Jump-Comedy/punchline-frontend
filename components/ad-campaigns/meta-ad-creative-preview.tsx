import React from "react";
import {useLazyGetMetaAdCreativePreviewQuery, useLazyGetMetaAdPreviewQuery} from "@store/adsSlice";
import {MetaPreview} from "@components/ad-campaigns/meta-preview";

export function MetaAdCreativePreview({metaAdCreativeId, adPlatformAccountId}: {metaAdCreativeId: string, adPlatformAccountId: string}) {
    const [getMetaAdCreativePreview] = useLazyGetMetaAdCreativePreviewQuery()

    const loader = async (format: string) => {
        const result = await getMetaAdCreativePreview({
            meta_ad_creative_id: metaAdCreativeId,
            ad_format: format,
            ad_platform_account_id: adPlatformAccountId
        })
        return result.data
    }

    return <MetaPreview previewLoader={loader}/>
}
