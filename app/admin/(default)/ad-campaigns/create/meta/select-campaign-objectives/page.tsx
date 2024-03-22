"use client"
import {PageNameNew} from "../../../../../../../components/page-name-new";
import {useSelector} from "react-redux";
import {addCampaignObjective, selectCreateAdCampaign} from "../../../../../../../store/ad-campaign-slice";
import {FaAnglesLeft, FaAnglesRight} from "react-icons/fa6";
import React, {useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import {Form, Formik} from "formik";
import {useToastErrorHandler} from "../../../../../../../hooks/toast-error-handler";
import {useAppDispatch} from "../../../../../../../store/store";
import {
    useGetMetaCampaignObjectivesQuery,
    useGetMetaCountriesQuery,
    useLazyGetAdPlatformAccountQuery
} from "../../../../../../../store/adsSlice";
import {SelectInput} from "../../../../../../../components/forms/select-input";
import SelectMetaCities from "../../../../../../../components/forms/select-meta-cities";

type SelectCampaignObjectiveValues = {
    campaign_objective: string
    country: string
}

export default function Page() {
    const router = useRouter()
    const dispatch = useAppDispatch()
    const createAdCampaign = useSelector(selectCreateAdCampaign)
    const {data: campaignObjectives} = useGetMetaCampaignObjectivesQuery()
    const {data: countries} = useGetMetaCountriesQuery()
    const [getAdPlatformAccount] = useLazyGetAdPlatformAccountQuery()
    const [accessToken, setAccessToken] = useState<string>()

    const onSubmit = useToastErrorHandler(async (values: SelectCampaignObjectiveValues) => {
        dispatch(addCampaignObjective(values))
    })

    useEffect(() => {
        if (!createAdCampaign) return
        getAdPlatformAccount(createAdCampaign.ad_platform_account_id).then(r => setAccessToken(r.data?.access_token))
    }, [createAdCampaign])

    if (!createAdCampaign || !campaignObjectives || !accessToken) return <div>Loading...</div>
    return <div>
        <PageNameNew title={"Select Campaign Objectives"}/>

        <Formik initialValues={{
            campaign_objective: createAdCampaign.campaign_objective,
            country: createAdCampaign.country
        }} onSubmit={onSubmit}>{props => <Form className={"flex flex-col gap-y-4 max-w-lg"}>
            <SelectInput options={campaignObjectives}
                         name={"campaign_objective"}
                         label={"Campaign Objectives"}
                         optionDisplayField={"description"}
                         optionValueField={"id"}/>

            <SelectInput options={countries}
                         name={"country"}
                         label={"Country"}
                         optionDisplayField={"description"}
                         optionValueField={"id"}/>

            <SelectMetaCities country_code={props.values.country}
                              access_token={accessToken}/>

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
