import React, {useEffect, useState} from "react";
import {Form, Formik} from "formik";
import {TextInput} from "../forms/text-input";
import {RadioInput} from "../forms/radio-input";
import {useGetMetaCampaignObjectivesQuery} from "@store/adsSlice";
import {useToastErrorHandler} from "@hooks/toast-error-handler";
import {selectMetaCreateAdSetState, setMetaCreateAdSetNameAndObjective} from "@store/meta-create-ad-set-slice";
import {useAppDispatch} from "@store/store";
import {useRouter} from "next/navigation";
import {useSelector} from "react-redux";

type Inputs = {name: string, campaign_objective: string}
type CreateMetaCampaignProps = {
    adPlatformAccountId: number
}
export default function CreateMetaCampaign({adPlatformAccountId}: CreateMetaCampaignProps) {

    const metaCreateAdSetState = useSelector(selectMetaCreateAdSetState)

    const dispatch = useAppDispatch()
    const router = useRouter()
    const {data: metaCampaignObjectives} = useGetMetaCampaignObjectivesQuery()
    const [initialValues, setInitialValues] = useState<Inputs>()
    const onSubmit = useToastErrorHandler(async (values: Inputs) => {
        dispatch(setMetaCreateAdSetNameAndObjective({
            name: values.name,
            campaign_objective: values.campaign_objective,
            ad_platform_account_id: adPlatformAccountId
        }))
        router.push(`/admin/ad-campaigns/create/meta/${adPlatformAccountId}/targeting`)
    })
    useEffect(() => {
        if (!metaCreateAdSetState) return
        setInitialValues({
            name: metaCreateAdSetState.name,
            campaign_objective: metaCreateAdSetState.campaign_objective,
        })
    }, [metaCreateAdSetState]);

    if (!metaCampaignObjectives || !initialValues) return <div>Loading...</div>
    return <>
        <pre>{JSON.stringify(metaCreateAdSetState, null, 2)}</pre>
        <Formik initialValues={ initialValues } onSubmit={onSubmit}>
            {props => <Form className={"flex flex-col gap-y-4"}>
                <TextInput name={"name"} label={"Campaign Name"}/>
                <div>
                    <span className="label-text">What kind of campaign would you like to create?</span>
                    <div className={"flex flex-col gap-y-2"}>
                    {metaCampaignObjectives.map( (type, idx) => <div key={type.id} className={"flex flex-col"}>
                        <div>
                            <RadioInput checked={props.values.campaign_objective === type.key} value={type.key} name={"campaign_objective"} label={type.title}/>
                        </div>
                        <div>
                            <div className={"text-xs text-gray-500"}>{type.description}</div>
                        </div>
                    </div>)}
                    </div>
                </div>
                <div className={"flex justify-center"}>
                    <button type={"submit"} className={"btn btn-primary"}>Next</button>
                </div>
            </Form>}
        </Formik>
    </>
}
