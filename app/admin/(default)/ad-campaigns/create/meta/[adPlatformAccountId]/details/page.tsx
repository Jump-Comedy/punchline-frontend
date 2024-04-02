"use client"
import {PageNameNew} from "@components/page-name-new";
import React, {useEffect, useState} from "react";
import {Form, Formik} from "formik";
import {SelectInput} from "@components/forms/select-input";
import SelectMetaTimes from "@components/forms/select-meta-times";
import SelectMetaBudget from "@components/forms/select-meta-budget";
import {useGetMetaAdPixelsQuery} from "@store/adsSlice";
import {useRouter} from "next/navigation";
import {useAppDispatch} from "@store/store";
import {useSelector} from "react-redux";
import {
    fromUtcString,
    selectMetaCreateAdSetState,
    setMetaCreateAdSetDetails,
    toUtcString
} from "@store/meta-create-ad-set-slice";
import dayjs from "dayjs";


dayjs.extend(require('dayjs/plugin/utc'))
dayjs.extend(require('dayjs/plugin/timezone'))
type Inputs = {
    pixel_id: string
    start_time: Date | null
    end_time: Date | null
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
        if (!initialValues) {
            setInitialValues({
                pixel_id: metaCreateAdSetState.pixel_id,
                start_time: fromUtcString(metaCreateAdSetState.start_time),
                end_time: fromUtcString(metaCreateAdSetState.end_time),
                budget_type: metaCreateAdSetState.budget_type,
                budget_amount: metaCreateAdSetState.budget_amount,
                bid_amount: metaCreateAdSetState.bid_amount,
            })
        }
    }, [metaCreateAdSetState, initialValues]);

    if (!metaAdPixels || !initialValues || !metaCreateAdSetState) return <div>Loading...</div>
    return <>
        <PageNameNew title={"Select Details"}/>
        <Formik initialValues={ initialValues } onSubmit={async (values: Inputs) => {
            dispatch(setMetaCreateAdSetDetails({
                ...values,
                start_time: toUtcString(values.start_time),
                end_time: toUtcString(values.end_time)
            }))
            router.push(`/admin/ad-campaigns/create/meta/${params.adPlatformAccountId}/review`)
        } }>{props =><Form className={"flex flex-col gap-y-4"}>
            {metaCreateAdSetState.campaign_objective === "OUTCOME_SALES" && <SelectInput label={"Select Pixel"}
                         defaultDisplayValue={""}
                         defaultDisplay={"Select Pixel"}
                         options={metaAdPixels.data} name={"pixel_id"}
                         optionValueField={"id"} optionDisplayField={(item: any) => `${item.name} - ${item.id}`}/>}

            <SelectMetaTimes props={props}/>

            <SelectMetaBudget props={props}/>


            <div className={"flex justify-center gap-x-4"}>
                <button type={"button"} onClick={() => {
                    dispatch(setMetaCreateAdSetDetails({
                        ...props.values,
                        start_time: toUtcString(props.values.start_time),
                        end_time: toUtcString(props.values.end_time)
                    }))
                    router.push(`/admin/ad-campaigns/create/meta/${params.adPlatformAccountId}/targeting`)
                }} className={"btn btn-primary"}>Back</button>
                <button type={"submit"} className={"btn btn-primary"}>Next</button>
            </div>
        </Form>}</Formik>
        </>
}
