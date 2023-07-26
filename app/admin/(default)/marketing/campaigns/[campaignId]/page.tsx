"use client"
import {useAppDispatch} from "../../../../../../store/store";
import {
    useGetCampaignQuery,
    useUpdateCampaignMutation
} from "../../../../../../store/apiSlice";
import {addError, addSuccess, clearMessages} from "../../../../../../store/messages-slice";
import {scrollToTop} from "../../../../../../utils/scroll-to-top";
import {PageName} from "../../../../../../components/page-name";
import {ToastContainer} from "react-toastify";
import CampaignFormFields, {CampaignValues} from "../../../../../../components/campaign-form-fields";
import * as React from "react";
import {useEffect, useState} from "react";
import {MarketingTabs} from "../../../../../../components/mailing-list-tabs";

export default function Page({params}: any) {
    const dispatch = useAppDispatch()
    const {data: campaign, isLoading: isLoadingGetCampaign} = useGetCampaignQuery(params.campaignId)
    const [initialValues, setInitialValues] = useState<CampaignValues>()
    const [updateCampaign] = useUpdateCampaignMutation()

    useEffect(() => {
        if (isLoadingGetCampaign || !campaign) return
        setInitialValues({
            id: campaign.id,
            name: campaign.providerCampaign.name,
            subject: campaign.providerCampaign.subject,
            body: campaign.providerCampaign.body,
            fromEmailName: campaign.providerCampaign.fromEmailName,
            replyToEmail: campaign.providerCampaign.replyToEmail,
            listId: campaign.providerCampaign.lists[0].id as unknown as string,
            accountId: campaign.account.id,
            status: campaign.providerCampaign.status,
            templateId: campaign.template?.id
        })
    }, [isLoadingGetCampaign, campaign])


    const update = async (values: CampaignValues) => {
        dispatch(clearMessages())
        try {
            await updateCampaign(values).unwrap()
            dispatch(addSuccess("Campaign updated"))
        } catch (e: any) {
            dispatch(addError(e.data.error))
        }
        scrollToTop()
    }
    if (!initialValues) return <div>Loading...</div>
    return <div>
        <MarketingTabs activeId={"campaigns"}/>
        <PageName title={"Edit Campaign"}/>
        <ToastContainer/>
        <CampaignFormFields initialValues={initialValues} onSubmit={update}/>
    </div>
}