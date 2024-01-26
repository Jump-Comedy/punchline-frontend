import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";
import {useLazyGetCampaignsQuery} from "../store/apiSlice";
import {useEffect, useState} from "react";
import {defaultPaginationInput} from "./pagination";
import {Campaign, CampaignStatus} from "../models/models";

export default function useCampaigns(status?: CampaignStatus) {
    const account = useSelector(selectAccount)
    const [getCampaigns] = useLazyGetCampaignsQuery()
    const [campaigns, setCampaigns] = useState<Campaign[]>()

    useEffect(() => {
        if (!account) return
        getCampaigns({
            ...defaultPaginationInput,
            accountId: account.id,
            status: status ? status.toString() : CampaignStatus.SENT}).then(r => setCampaigns(r.data?.items))
    }, [account])

    return {campaigns}

}
