"use client"
import {PageNameNew} from "../../../../../../../../components/page-name-new";
import {FaAnglesLeft} from "react-icons/fa6";
import React, {useState} from "react";
import {useRouter} from "next/navigation";
import {Form, Formik} from "formik";
import {useToastErrorHandler} from "../../../../../../../../hooks/toast-error-handler";
import {
    useCreateMetaCampaignMutation,
    useGetMetaAdPixelsQuery,
    useGetMetaCountriesQuery,
    useGetMetaCustomAudiencesQuery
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
    custom_audience_id: string
    name: string
    campaign_objective: string
    optimization_goal: string
    billing_event: string
    country: string
    start_time: Date
    end_time: Date
    cities: any[]
    meta_ad_creative_id: string
    meta_ad_pixel_id: string
    bid_amount: number
    budget_amount: number
    budget_type: string
}

export default function Page({params}: any) {
    const router = useRouter()
    const {data: countries} = useGetMetaCountriesQuery()
    const {data: metaAdPixels} = useGetMetaAdPixelsQuery(params.adPlatformAccountId)
    const [metaAdCreative, setMetaAdCreative] = useState<any>()
    const {data: metaCustomAudiences, refetch: metaCustomAudiencesRefetch} = useGetMetaCustomAudiencesQuery(params.adPlatformAccountId)
    const [showImageUploader, setShowImageUploader] = useState(false)
    const [createMetaCampaign] = useCreateMetaCampaignMutation()
    const onSubmit = useToastErrorHandler(async (values: SelectCampaignObjectiveValues) => {
        const payload = {
            ...values,
            ad_platform_account_id: params.adPlatformAccountId,
            meta_ad_creative_id: metaAdCreative.id,
        }
        await createMetaCampaign(payload).unwrap()
    })

    if (!metaCustomAudiences || !metaAdPixels) return <div>Loading...</div>
    return <div>
        <PageNameNew title={"Select Campaign Objectives"}/>

        <Formik initialValues={{
            custom_audience_id: "",
            bid_amount: 0,
            budget_amount: 0,
            budget_type: "lifetime_budget",
            meta_ad_pixel_id: metaAdPixels.data[0].id,
            meta_ad_creative_id: "",
            cities: [],
            name: "",
            end_time: new Date(),
            start_time: new Date(),
            campaign_objective: "OUTCOME_SALES",
            optimization_goal: "OFFSITE_CONVERSIONS",
            billing_event: "IMPRESSIONS",
            country: ""
        }} onSubmit={onSubmit}>{props => <Form className={"flex flex-col gap-y-4 max-w-lg"}>

            <TextInput name={"name"} label={"Campaign Name"}/>

            <div className={"flex flex-col p-2 bg-gray-100"}>
                <div className={"label-text"}>Location</div>
            <SelectInput options={countries}
                         name={"country"}
                         label={"Country"}
                         optionDisplayField={"description"}
                         optionValueField={"id"}/>

            <SelectMetaCities countryCode={props.values.country}
                              onChange={(val: any) => {
                                  props.setFieldValue("cities", val)
                              }}
                              adPlatformAccountId={params.adPlatformAccountId}/>

            </div>
            <div className={"flex gap-x-2 items-end"}>
                {metaCustomAudiences.length == 0 ? <div>No custom audiences exist.</div> :
                    <SelectInput label={"Select Audience"} options={metaCustomAudiences} name={"custom_audience_id"} optionValueField={"id"} optionDisplayField={"name"}/>}
                    <div className={"pb-2"}><MetaCustomAudiencePicker onUpdate={() => {
                        metaCustomAudiencesRefetch()
                    }} adPlatformAccountId={params.adPlatformAccountId}/></div>

            </div>

            <SelectInput label={"Select Pixel"} options={metaAdPixels.data} name={"meta_ad_pixel_id"} optionValueField={"id"} optionDisplayField={(item: any) => `${item.name} - ${item.id}`}/>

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
                    Create Campaign
                </button>
            </div>
        </Form>}</Formik>


        {showImageUploader && <dialog className={`modal ${showImageUploader ? 'modal-open' : ''}`}>
            <div className="modal-box">
                <AdsImageUploader onSelect={(adCreative) => {
                    console.log("ad cre ", adCreative)
                    setShowImageUploader(false)
                    setMetaAdCreative(adCreative)
                    setShowImageUploader(false)
                }} adPlatformAccountId={params.adPlatformAccountId}/>
            </div>
        </dialog>}


    </div>
}
