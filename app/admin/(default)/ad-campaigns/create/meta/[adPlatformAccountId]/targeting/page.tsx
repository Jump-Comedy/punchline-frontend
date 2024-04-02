"use client"
import {PageNameNew} from "@components/page-name-new";
import {Form, Formik} from "formik";
import {SelectInput} from "@components/forms/select-input";
import SelectMetaCities from "@components/forms/select-meta-cities";
import React, {useEffect, useState} from "react";
import {useGetAdPlatformCampaignQuery, useGetMetaCountriesQuery, useGetMetaCustomAudiencesQuery} from "@store/adsSlice";
import MetaCustomAudiencePicker from "@components/meta-custom-audience-picker";
import SelectAdPlatformsInput from "@components/ad-campaigns/select-ad-platforms-input";
import {useRouter} from "next/navigation";
import {MetaCity} from "@models/ad-campaigns";
import {selectMetaCreateAdSetState, setMetaCreateAdSetTargeting} from "@store/meta-create-ad-set-slice";
import {useSelector} from "react-redux";
import {useAppDispatch} from "@store/store";

type Inputs = {
    platform_ids: string[],
    country: string
    cities: MetaCity[]
    custom_audience_ids: string

}
export default function Page({params}: any) {
    const adPlatformAccountId = Number(params.adPlatformAccountId)
    const {data: countries} = useGetMetaCountriesQuery()
    const {data: metaCustomAudiences, refetch: metaCustomAudiencesRefetch} = useGetMetaCustomAudiencesQuery(adPlatformAccountId)
    const router = useRouter()
    const [initialValues, setInitialValues] = useState<Inputs>()
    const dispatch = useAppDispatch()
    const metaCreateAdSetState = useSelector(selectMetaCreateAdSetState)
    useEffect(() => {
        if (!metaCreateAdSetState) return
        setInitialValues({
            platform_ids: metaCreateAdSetState.platforms_ids,
            custom_audience_ids: metaCreateAdSetState.custom_audience_ids.length ? metaCreateAdSetState.custom_audience_ids[0] : "",
            cities: metaCreateAdSetState.cities,
            country: metaCreateAdSetState.country ? metaCreateAdSetState.country : ""
        })
    }, [metaCreateAdSetState]);
    if (!metaCustomAudiences || !initialValues || !metaCreateAdSetState) return <div>Loading...</div>
    return <div>
        <PageNameNew title={"Select Target Audience"}/>

        <Formik initialValues={ initialValues } onSubmit={async (values: Inputs) => {
            dispatch(setMetaCreateAdSetTargeting(values))
            router.push(`/admin/ad-campaigns/create/meta/${adPlatformAccountId}/details`)

        } }>{props =><Form className={"flex flex-col gap-y-4"}>
            {JSON.stringify(initialValues,null, 2)}
            <div>
                <SelectAdPlatformsInput props={props}/>
            </div>

            <div className={"flex flex-col p-2 bg-gray-100"}>
                <div className={"label-text"}>Location</div>
                <SelectInput options={countries}
                             name={"country"}
                             label={"Country"}
                             optionDisplayField={"description"}
                             optionValueField={"id"}/>

                <SelectMetaCities countryCode={props.values.country}
                                  value={props.values.cities}
                                  onChange={(val: any) => {
                                      props.setFieldValue("cities", val)
                                  }}
                                  adPlatformAccountId={adPlatformAccountId}/>

            </div>

            <div className={"flex gap-x-2 items-end"}>
                {metaCustomAudiences.length == 0 ? <div>No custom audiences exist.</div> :
                    <SelectInput
                                 defaultDisplay={"Select an Audience"}
                                 defaultDisplayValue={""}
                                 label={"Select Audience"}
                                 options={metaCustomAudiences}
                                 name={"custom_audience_ids"}
                                 optionValueField={"id"}
                                 optionDisplayField={"name"}/>}
                <div className={"pb-2"}><MetaCustomAudiencePicker onUpdate={() => {
                    metaCustomAudiencesRefetch()
                }} adPlatformAccountId={adPlatformAccountId}/></div>
            </div>

            <div className={"flex justify-center gap-x-3"}>
                <button className={"btn btn-primary"} type={"button"} onClick={() => {
                    router.push(`/admin/ad-campaigns/create/meta/${adPlatformAccountId}/campaign-name`)

                }}>Back</button>
                <button type={"submit"} className={"btn btn-primary"}>Next</button>
            </div>

        </Form>}</Formik>
    </div>
}
