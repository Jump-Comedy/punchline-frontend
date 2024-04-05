import React from "react";
import {useLazyGetMetaAdPreviewQuery} from "@store/adsSlice";
import {MetaPreview} from "@components/ad-campaigns/meta-preview";

export function MetaAdPreview({metaAdId, adPlatformAccountId}: {metaAdId: string, adPlatformAccountId: string}) {
    const [getMetaAdPreview] = useLazyGetMetaAdPreviewQuery()

    const loader = async (format: string) => {
        const result = await getMetaAdPreview({
            meta_ad_id: metaAdId,
            ad_format: format,
            ad_platform_account_id: adPlatformAccountId
        })
        return result.data
    }

    return <MetaPreview previewLoader={loader}/>
}
