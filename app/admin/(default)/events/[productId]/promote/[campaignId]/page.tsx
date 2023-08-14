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
import Link from "next/link";
import {FaAngleDoubleLeft, FaAngleDoubleRight} from "react-icons/fa";
import PromoteEventsHeader from "../../../../../../../components/promote-event-header";
import CampaignSteps from "../../../../../../../components/campaign-steps";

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
        <PromoteEventsHeader product={product}/>
        <CampaignSteps step={3} skipDesignSelect={true}/>
        <Formik enableReinitialize={true} initialValues={initialValues} onSubmit={update}>{props => <Form>
            <div className={"flex gap-4 my-1 p-2 bg-gray-100 rounded-xl"}>
                <div className={"grow flex gap-x-4"}>
                    <div className={"grow"}>
                        <Link href={`/admin/events/${params.productId}/promote?campaignId=${params.campaignId}`} className={"btn btn-primary"}><FaAngleDoubleLeft/> Back</Link>
                    </div>
                    <div className={"flex grow place-content-end"}>
                        <button type={"submit"} className={"btn btn-primary"}>Next <FaAngleDoubleRight/></button>
                    </div>
                </div>
            </div>
            <CampaignFormFields formProps={props} initialValues={initialValues}/></Form>}</Formik></>

}