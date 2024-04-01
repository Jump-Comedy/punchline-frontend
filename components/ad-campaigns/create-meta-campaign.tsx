import React from "react";
import {CreateMetaCampaignValues} from "../../models/ad-campaigns";
import {Form, Formik} from "formik";
import {TextInput} from "../forms/text-input";
import {RadioInput} from "../forms/radio-input";
import {useCreateMetaCampaignMutation, useGetMetaCampaignObjectivesQuery} from "../../store/adsSlice";
import {useToastErrorHandler} from "../../hooks/toast-error-handler";

type CreateMetaCampaignProps = {
    adPlatformAccountId: number
    onSuccess: (campaignId: number) => void
}
export default function CreateMetaCampaign({onSuccess, adPlatformAccountId: ad_platform_account_id}: CreateMetaCampaignProps) {

    const {data: metaCampaignObjectives} = useGetMetaCampaignObjectivesQuery()
    const [createMetaCampaign] = useCreateMetaCampaignMutation()
    const onSubmit = useToastErrorHandler(async (values: CreateMetaCampaignValues) => {
        const result = await createMetaCampaign(values).unwrap()
        onSuccess(result.data)
    }, "Campaign Created")
    if (!metaCampaignObjectives) return <div>Loading...</div>
    return <>
        <Formik initialValues={ { name: "", campaign_objective: "", ad_platform_account_id } } onSubmit={onSubmit}>
            {props => <Form className={"flex flex-col gap-y-4"}>
                <TextInput name={"name"} label={"Campaign Name"}/>
                <div>
                    <span className="label-text">What kind of campaign would you like to create?</span>
                    <div className={"flex flex-col gap-y-2"}>
                    {metaCampaignObjectives.map( (type, idx) => <div key={type.id} className={"flex flex-col"}>
                        <div>
                            <RadioInput value={type.key} name={"campaign_objective"} label={type.title}/>
                        </div>
                        <div>
                            <div className={"text-xs text-gray-500"}>{type.description}</div>
                        </div>
                    </div>)}
                    </div>
                </div>
                <div className={"flex justify-center"}>
                    <button type={"submit"} className={"btn btn-primary"}>Create Campaign</button>
                </div>
            </Form>}
        </Formik>
    </>
}
