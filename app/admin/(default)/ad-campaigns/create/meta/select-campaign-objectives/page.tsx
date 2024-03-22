"use client"
import {PageNameNew} from "../../../../../../../components/page-name-new";
import {useSelector} from "react-redux";
import {addCampaignObjective, selectCreateAdCampaign} from "../../../../../../../store/ad-campaign-slice";
import {FaAnglesLeft, FaAnglesRight} from "react-icons/fa6";
import React from "react";
import {useRouter} from "next/navigation";
import {Form, Formik} from "formik";
import {useToastErrorHandler} from "../../../../../../../hooks/toast-error-handler";
import {useAppDispatch} from "../../../../../../../store/store";
import {useGetMetaCampaignObjectivesQuery} from "../../../../../../../store/adsSlice";
import {SelectInput} from "../../../../../../../components/forms/select-input";

type SelectCampaignObjectiveValues = {
    campaign_objective: string
}

export default function Page() {
    const router = useRouter()
    const dispatch = useAppDispatch()
    const createAdCampaign = useSelector(selectCreateAdCampaign)
    const {data: campaignObjectives} = useGetMetaCampaignObjectivesQuery()

    const onSubmit = useToastErrorHandler(async (values: SelectCampaignObjectiveValues) => {
        console.log("values are ", values)
        dispatch(addCampaignObjective(values))
        //router.push("/admin/ad-campaigns/create/select-campaign-objectives")
    })

    if (!createAdCampaign || !campaignObjectives) return <div>Loading...</div>
    return <div>
        <PageNameNew title={"Select Campaign Objectives"}/>

        <Formik initialValues={{
            campaign_objective: createAdCampaign.campaign_objective
        }} onSubmit={onSubmit}>{props => <Form className={"flex flex-col gap-y-4 max-w-lg"}>
            <SelectInput options={campaignObjectives}
                         name={"campaign_objective"}
                         label={"Campaign Objectives"}
                         optionDisplayField={"description"}
                         optionValueField={"id"}/>

            <div className={"flex justify-between w-full"}>
                <button type={"button"} className={"btn btn-primary"} onClick={() => {
                    router.push("/admin/ad-campaigns/create/select-ad-platforms")
                }}>
                    <FaAnglesLeft /> Back
                </button>

                <button className={"btn btn-primary"}>
                    <FaAnglesRight /> Select Audiences
                </button>
            </div>
        </Form>}</Formik>


    </div>
}
