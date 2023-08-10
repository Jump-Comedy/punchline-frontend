"use client"
import {useLazyGetCampaignQuery, useUpdateCampaignMutation} from "../../../../../../store/apiSlice";
import {toast, ToastContainer} from "react-toastify";
import CampaignFormFields, {CampaignValues} from "../../../../../../components/campaign-form-fields";
import * as React from "react";
import {useEffect, useState} from "react";
import CampaignSteps from "../../../../../../components/campaign-steps";
import {Campaign, SubscriberFilter} from "../../../../../../models/models";
import {toastOptions} from "../../../../../../utils/toast-options";
import useCampaignInitialValues from "../../../../../../hooks/campaign-initial-values";
import {Form, Formik} from "formik";
import Link from "next/link";
import {FaAngleDoubleLeft} from "react-icons/fa";
import {useRouter} from "next/navigation";
import {useSelector} from "react-redux";
import {selectAccount} from "../../../../../../store/account-slice";

export default function Page({params}: any) {
    const [updateCampaign] = useUpdateCampaignMutation()
    const account = useSelector(selectAccount)
    const initialValues = useCampaignInitialValues(params.campaignId)
    const router = useRouter()

    async function saveChanges(values: CampaignValues, nextAction: string) {
        try {
            values.accountId = account?.id
            const campaignResult = await updateCampaign(values).unwrap()
            if (nextAction === 'exit') {
                router.push("/admin/marketing/campaigns")
            } else if (nextAction === 'next') {
                router.push(`/admin/marketing/campaigns/${campaignResult.id}/review?cache=${Math.random()}`)
            } else if (nextAction === 'design') {
                router.push(`/admin/marketing/campaigns/email-builder?campaignId=${campaignResult.id}`)
            } else if (nextAction === 'product-promo') {
                router.push(`/admin/events/`)
            }

        } catch (e: any) {
            toast.warning(e.data.error[0], toastOptions)
        }
    }

    if (!initialValues) return <div>Loading...</div>
    return <div>
        <CampaignSteps step={3}/>
        <ToastContainer/>
        <Formik enableReinitialize={true} initialValues={initialValues} onSubmit={() => undefined}>{props => <Form>
            <div className={"flex gap-4 my-1 p-2 bg-gray-200 rounded-xl"}>
                <div className={"grow flex gap-x-4"}>
                    <div className={"grow"}>
                        <Link href={`/admin/marketing/campaigns/email-builder?campaignId=${initialValues.id}`} className={"btn btn-ghost"}><FaAngleDoubleLeft/> Back</Link>
                    </div>
                    <div className={"flex grow place-content-end"}>
                        <button onClick={() => saveChanges(props.values, 'exit')} type={"button"} className={"btn btn-ghost"}>Save Changes & Send Later</button>
                        <button onClick={() => saveChanges(props.values, 'next')} type={"button"} className={"btn btn-primary"}>Save Changes & Review Email</button>
                    </div>
                </div>
            </div>
        <CampaignFormFields formProps={props} initialValues={initialValues}/>
        </Form>}</Formik>

    </div>
}