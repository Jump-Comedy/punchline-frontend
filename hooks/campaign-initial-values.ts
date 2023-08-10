import {useEffect, useState} from "react";
import {toast} from "react-toastify";
import {toastOptions} from "../utils/toast-options";
import {CampaignValues} from "../components/campaign-form-fields";
import {useLazyGetCampaignQuery} from "../store/apiSlice";

export default function useCampaignInitialValues(campaignId: string) {
    const [initialValues, setInitialValues] = useState<CampaignValues>()
    const [getCampaign] = useLazyGetCampaignQuery()

    useEffect(() => {
        const load = async () => {
            try {
                const campaign = await getCampaign(campaignId).unwrap()
                setInitialValues({
                    id: campaign.id,
                    name: campaign.name,
                    subject: campaign.subject,
                    fromEmailName: campaign.fromEmailName,
                    replyToEmail: campaign.replyToEmail,
                    accountId: campaign.account?.id,
                    status: campaign.status,
                    body: campaign.body,
                    subscriberFilters: campaign.subscriberFilters
                })

            } catch (e: any) {
                toast.warning("Could not load campaign ", toastOptions)
            }
        }
        load()
    }, [])

    return initialValues
}