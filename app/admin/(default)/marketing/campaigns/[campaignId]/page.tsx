"use client"
import {useLazyGetCampaignQuery, useUpdateCampaignMutation} from "../../../../../../store/apiSlice";
import {toast, ToastContainer} from "react-toastify";
import CampaignFormFields, {CampaignValues} from "../../../../../../components/campaign-form-fields";
import * as React from "react";
import {useEffect, useState} from "react";
import CampaignSteps from "../../../../../../components/campaign-steps";
import {Campaign} from "../../../../../../models/models";
import {toastOptions} from "../../../../../../utils/toast-options";

export default function Page({params}: any) {
    const [getCampaign] = useLazyGetCampaignQuery()
    const [initialValues, setInitialValues] = useState<CampaignValues>()
    const [updateCampaign] = useUpdateCampaignMutation()

    useEffect(() => {
        const load = async () => {
            try {
                const campaign = await getCampaign(params.campaignId).unwrap()
                setInitialValues({
                    id: campaign.id,
                    name: campaign.name,
                    subject: campaign.subject,
                    fromEmailName: campaign.fromEmailName,
                    replyToEmail: campaign.replyToEmail,
                    mailingListId: campaign.mailingList?.id,
                    accountId: campaign.account?.id,
                    status: campaign.providerCampaign?.status,
                    body: campaign.body,
                    subscriberFilters: campaign.subscriberFilters
                })

            } catch (e: any) {
                toast.warning("Could not load campaign ", toastOptions)
            }
        }
        if (params.campaignId) {
            load()
        }
    }, [])


    const update = async (values: CampaignValues): Promise<Campaign> => {
        return await updateCampaign(values).unwrap()
    }
    if (!initialValues) return <div>Loading...</div>
    return <div>
        <CampaignSteps step={3}/>
        <ToastContainer/>
        <CampaignFormFields initialValues={initialValues} onSubmit={update}/>
    </div>
}