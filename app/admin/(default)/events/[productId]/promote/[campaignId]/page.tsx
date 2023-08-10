"use client"
import {useGetProductQuery, useUpdateCampaignMutation} from "../../../../../../../store/apiSlice";
import CampaignFormFields, {CampaignValues} from "../../../../../../../components/campaign-form-fields";
import * as React from "react";
import useCampaignInitialValues from "../../../../../../../hooks/campaign-initial-values";
import {Form, Formik} from "formik";
import {useRouter} from "next/navigation";
import {toast} from "react-toastify";
import {toastOptions} from "../../../../../../../utils/toast-options";
import {useSelector} from "react-redux";
import {selectAccount} from "../../../../../../../store/account-slice";

export default function Page({params}: any) {
    const {data: product} = useGetProductQuery(params.productId)
    const [updateCampaign] = useUpdateCampaignMutation()
    const initialValues = useCampaignInitialValues(params.campaignId)
    const router = useRouter()
    const account = useSelector(selectAccount)


    const update = async (values: CampaignValues) => {
        values.accountId = account?.id
        try {
            const campaign = await updateCampaign(values).unwrap()
            router.push(`/admin/events/${product?.id}/promote/${campaign.id}/review`)
        } catch (e: any) {
            toast.warning(e.data.error[0], toastOptions)
        }
    }

    if (!initialValues || !product) return <div>Loading...</div>
    return <>
        <Formik enableReinitialize={true} initialValues={initialValues} onSubmit={update}>{props => <Form>
            <button type={"submit"} className={"btn btn-primary"}>Next</button>
            <CampaignFormFields formProps={props} initialValues={initialValues}/></Form>}</Formik></>

}