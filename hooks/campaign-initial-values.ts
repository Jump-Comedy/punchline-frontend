import {useEffect, useState} from "react";
import {toast} from "react-toastify";
import {toastOptions} from "../utils/toast-options";
import {CampaignValues} from "../components/campaign-form-fields";
import {useLazyGetCampaignQuery} from "../store/apiSlice";
import {CampaignSchedule, SendStrategy} from "../models/models";
import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";

export default function useCampaignInitialValues(campaignId: string) {
    const [initialValues, setInitialValues] = useState<CampaignValues>()
    const [getCampaign] = useLazyGetCampaignQuery()
    const account = useSelector(selectAccount)

    useEffect(() => {
        if (!account) return
        const load = async () => {
            try {
                const campaign = await getCampaign(campaignId).unwrap()
                setInitialValues({
                    id: campaign.id,
                    name: campaign.name,
                    subject: campaign.subject,
                    fromEmailName: campaign.fromEmailName ? campaign.fromEmailName : account.fromEmailName,
                    replyToEmail: campaign.replyToEmail ? campaign.replyToEmail : account.replyToEmail,
                    accountId: campaign.account?.id,
                    status: campaign.status,
                    body: campaign.body,
                    subscriberFilters: campaign.subscriberFilters,
                    schedule: campaign.schedule ? campaign.schedule : {
                        sendStrategy: SendStrategy.SEND_ONCE_NOW,
                        dates: []
                    },
                    subscriberCount: campaign.mailingList.subscriberCount,
                    filterStrategy: campaign.filterStrategy,
                    sendToSubscriberStartPosition: campaign.sendToSubscriberStartPosition,
                    sendToSubscriberEndPosition: campaign.sendToSubscriberEndPosition
                })

            } catch (e: any) {
                toast.warning("Could not load campaign ", toastOptions)
            }
        }
        load()
    }, [account])

    return initialValues
}
function getSendLaterSchedule(schedule: CampaignSchedule): string[] {
    if (!schedule || schedule.sendStrategy.toString() !== SendStrategy.SEND_MULTIPLE_TIMES.toString() || !schedule.dates || schedule.dates.length === 0) return []
    return schedule.dates
}