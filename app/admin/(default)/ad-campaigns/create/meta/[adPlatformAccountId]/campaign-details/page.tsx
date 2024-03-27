"use client"
import {PageNameNew} from "../../../../../../../../components/page-name-new";
import {FaAnglesLeft, FaAnglesRight} from "react-icons/fa6";
import React, {useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import {Form, Formik} from "formik";
import {useToastErrorHandler} from "../../../../../../../../hooks/toast-error-handler";
import {
    useGetMetaCountriesQuery,
    useGetMetaCustomAudiencesQuery,
    useLazyGetAdPlatformAccountQuery
} from "../../../../../../../../store/adsSlice";
import {SelectInput} from "../../../../../../../../components/forms/select-input";
import SelectMetaCities from "../../../../../../../../components/forms/select-meta-cities";
import SelectMetaBudget from "../../../../../../../../components/forms/select-meta-budget";
import SelectMetaTimes from "../../../../../../../../components/forms/select-meta-times";
import {TextInput} from "../../../../../../../../components/forms/text-input";
import MetaCustomAudiencePicker from "../../../../../../../../components/meta-custom-audience-picker";
import AdsImageUploader from "../../../../../../../../components/media/ad-image-uploader";
import MetaAdCreative from "../../../../../../../../components/media/meta-ad-creative";

type SelectCampaignObjectiveValues = {
    campaign_objective: string
    optimization_goal: string
    billing_event: string
    country: string
    start_time: Date
    end_time: Date
}

export default function Page({params}: any) {
    const router = useRouter()
    const {data: countries} = useGetMetaCountriesQuery()
    const [getAdPlatformAccount] = useLazyGetAdPlatformAccountQuery()
    const [accessToken, setAccessToken] = useState<string>()
    const [metaAdCreative, setMetaAdCreative] = useState<any>()
    const {data: metaCustomAudiences, refetch: metaCustomAudiencesRefetch} = useGetMetaCustomAudiencesQuery(params.adPlatformAccountId)
    const [showImageUploader, setShowImageUploader] = useState(false)
    const onSubmit = useToastErrorHandler(async (values: SelectCampaignObjectiveValues) => {
    })

    useEffect(() => {
        getAdPlatformAccount(params.adPlatformAccountId).then(r => setAccessToken(r.data?.access_token))
    }, [])

    if (!accessToken || !metaCustomAudiences) return <div>Loading...</div>
    return <div>
        <PageNameNew title={"Select Campaign Objectives"}/>

        <Formik initialValues={{
            end_time: new Date(),
            start_time: new Date(),
            campaign_objective: "OUTCOME_SALES",
            optimization_goal: "OFFSITE_CONVERSIONS",
            billing_event: "IMPRESSIONS",
            country: ""
        }} onSubmit={onSubmit}>{props => <Form className={"flex flex-col gap-y-4 max-w-lg"}>

            <TextInput name={"name"} label={"Campaign Name"}/>

            <SelectInput options={countries}
                         name={"country"}
                         label={"Country"}
                         optionDisplayField={"description"}
                         optionValueField={"id"}/>

            <SelectMetaCities country_code={props.values.country}
                              onChange={(val: any) => undefined}
                              access_token={accessToken}/>

            <div className={"flex gap-x-2 items-end"}>
                {metaCustomAudiences.length == 0 ? <div>No custom audiences exist.</div> :
                    <SelectInput label={"Select Audience"} options={metaCustomAudiences} name={"metaCustomAudiences"} optionValueField={"id"} optionDisplayField={"name"}/>}
                    <div className={"pb-2"}><MetaCustomAudiencePicker onUpdate={() => {
                        metaCustomAudiencesRefetch()
                    }} adPlatformAccountId={params.adPlatformAccountId}/></div>

            </div>

            <SelectMetaTimes props={props}/>

            <SelectMetaBudget props={props}/>

            <div className={"flex items-center gap-x-2"}>
            {metaAdCreative && <div>
                <MetaAdCreative adCreative={metaAdCreative}/>
            </div>}
            <button className={"btn btn-accent btn-sm"} type={"button"} onClick={() => setShowImageUploader(true)}>Select Ad Creative</button>
            </div>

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


        {showImageUploader && <dialog className={`modal ${showImageUploader ? 'modal-open' : ''}`}>
            <div className="modal-box">
                <AdsImageUploader onSelect={(adCreative) => {
                    setShowImageUploader(false)
                    setMetaAdCreative(adCreative)
                    setShowImageUploader(false)
                }} adPlatformAccountId={params.adPlatformAccountId}/>
            </div>
        </dialog>}


    </div>
}
