import {useEffect, useState} from "react";
import {Campaign} from "../models/models";
import {toast} from "react-toastify";
import {toastOptions} from "../utils/toast-options";
import {useLazyGetCampaignQuery} from "../store/apiSlice";

export default function useCampaign(campaignId: string) {
    const [campaign, setCampaign] = useState<Campaign>()
    const [getCampaign] = useLazyGetCampaignQuery()

    useEffect(() => {
        const load = async () => {
            try {
                setCampaign(await getCampaign(campaignId).unwrap())
            } catch (e: any) {
                toast.warning("Could not load campaign ", toastOptions)
            }
        }
        if (campaignId) {
            load()
        }
    }, [])

    return campaign
}