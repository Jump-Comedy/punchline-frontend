"use client"
import {PageName} from "../../../../../../components/page-name";
import * as React from "react";
import {useCreateCampaignMutation} from "../../../../../../store/apiSlice";
import CampaignFormFields from "../../../../../../components/campaign-form-fields";
import {ToastContainer} from "react-toastify";
import {addError, addSuccess, clearMessages} from "../../../../../../store/messages-slice";
import {useAppDispatch} from "../../../../../../store/store";
import {scrollToTop} from "../../../../../../utils/scroll-to-top";
import {useRouter} from "next/navigation";
import {MarketingTabs} from "../../../../../../components/mailing-list-tabs";

type CampaignValues = {
    id?: string
    name: string
    body: string
    listId: string
    replyToEmail: string
    fromEmailName: string
    subject: string
    accountId: string
    status: string
}
const initialValues: CampaignValues = {
    accountId: "", status: "draft", body: "", fromEmailName: "", listId: "", name: "", subject: "", replyToEmail: ""

}
export default function Page() {
    const dispatch = useAppDispatch()
    const [createCampaign] = useCreateCampaignMutation()
    const router = useRouter()

    const create = async (values: CampaignValues) => {
        dispatch(clearMessages())
        try {
            const result = await createCampaign(values).unwrap()
            dispatch(addSuccess("Campaign successfully created"))
            router.push(`/admin/marketing/campaigns/${result.id}`)
        } catch (e: any) {
            dispatch(addError(e.data.error))
        }
        scrollToTop()
    }

    return <div>
        <MarketingTabs activeId={"campaigns"}/>
        <PageName title={"Create Campaign"}/>
        <ToastContainer/>
        <CampaignFormFields initialValues={initialValues} onSubmit={create}/>
    </div>
}