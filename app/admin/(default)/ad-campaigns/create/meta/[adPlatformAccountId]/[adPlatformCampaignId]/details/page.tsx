"use client"
import {PageNameNew} from "../../../../../../../../../components/page-name-new";
import React, {useEffect, useState} from "react";
import {Form, Formik} from "formik";
import {SelectInput} from "../../../../../../../../../components/forms/select-input";
import SelectMetaTimes from "../../../../../../../../../components/forms/select-meta-times";
import SelectMetaBudget from "../../../../../../../../../components/forms/select-meta-budget";
import {useGetMetaAdPixelsQuery} from "../../../../../../../../../store/adsSlice";
import {useRouter} from "next/navigation";
import {useAppDispatch} from "../../../../../../../../../store/store";
import {useSelector} from "react-redux";
import {
    fromUtcString,
    selectMetaCreateAdSetState,
    setMetaCreateAdSetDetails,
    toUtcString
} from "../../../../../../../../../store/meta-create-ad-set-slice";
import dayjs from "dayjs";

dayjs.extend(require('dayjs/plugin/utc'))
dayjs.extend(require('dayjs/plugin/timezone'))
type Inputs = {
    pixel_ids: string[]
    start_time: Date
    end_time: Date
    budget_type: string
    bid_amount: number
    budget_amount: number

}
export default function Page({params}: any) {
    const {data: metaAdPixels} = useGetMetaAdPixelsQuery(params.adPlatformAccountId)
    const router = useRouter()
    const [initialValues, setInitialValues] = useState<Inputs>()
    const dispatch = useAppDispatch()

    const metaCreateAdSetState = useSelector(selectMetaCreateAdSetState)
    useEffect(() => {
        if (!metaCreateAdSetState) return
        console.log("state is ", metaCreateAdSetState)
        setInitialValues({
            pixel_ids: metaCreateAdSetState.pixel_ids,
            start_time: fromUtcString(metaCreateAdSetState.start_time),
            end_time: fromUtcString(metaCreateAdSetState.end_time),
            budget_type: metaCreateAdSetState.budget_type,
            budget_amount: metaCreateAdSetState.budget_amount,
            bid_amount: metaCreateAdSetState.bid_amount,
        })
    }, [metaCreateAdSetState]);

    if (!metaAdPixels || !initialValues) return <div>Loading...</div>
    return <>
        <PageNameNew title={"Select Details"}/>

        <Formik initialValues={ initialValues } onSubmit={(values: Inputs) => {
            console.log("vals ", values)
            dispatch(setMetaCreateAdSetDetails({
                ...values,
                start_time: toUtcString(values.start_time),
                end_time: toUtcString(values.end_time)
            }))
        } }>{props =><Form className={"flex flex-col gap-y-4"}>
            <SelectInput label={"Select Pixel"} options={metaAdPixels.data} name={"meta_ad_pixel_id"} optionValueField={"id"} optionDisplayField={(item: any) => `${item.name} - ${item.id}`}/>

            <SelectMetaTimes props={props}/>

            <SelectMetaBudget props={props}/>


            <div className={"flex justify-center gap-x-4"}>
                <button type={"button"} onClick={() => {
                    console.log("back val ", props.values)
                    dispatch(setMetaCreateAdSetDetails({
                        ...props.values,
                        start_time: toUtcString(props.values.start_time),
                        end_time: toUtcString(props.values.end_time)
                    }))
                    router.push(`/admin/ad-campaigns/create/meta/${params.adPlatformAccountId}/${params.adPlatformCampaignId}/targeting`)
                }} className={"btn btn-primary"}>Back</button>
                <button type={"submit"} className={"btn btn-primary"}>Next</button>
            </div>
        </Form>}</Formik>
        </>
}
