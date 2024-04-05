import {useGetMetaAdSetQuery} from "@store/adsSlice";

export default function useMetaAdSet(ad_platform_account_id: number, meta_ad_set_id: number) {
    const {data: meta_ad_set, refetch} = useGetMetaAdSetQuery({ad_platform_account_id, meta_ad_set_id})
    return {meta_ad_set, refetchMetaAdSet: () => refetch()}
}
