"use client"
import AutomationSteps from "../../../../../../components/automation-steps";
import {PageName} from "../../../../../../components/page-name";
import {useGetAutomationQuery, useGetTriggerTypesQuery} from "../../../../../../store/apiSlice";
import {SelectInput} from "../../../../../../components/forms/select-input";
import {Form, Formik} from "formik";
import {useToastErrorHandler} from "../../../../../../hooks/toast-error-handler";
import {useRouter} from "next/navigation";

export default function Page({params}: any) {
    const router = useRouter()
    const {data: automation} = useGetAutomationQuery(params.automationId)
    const {data: triggerTypes} = useGetTriggerTypesQuery()
    const submit = useToastErrorHandler(async (values: {triggerTypeId: string}) => {
        router.push(`/admin/automations/${params.automationId}/trigger-details?triggerTypeId=${values.triggerTypeId}`)
    })
    if (!triggerTypes || !automation) return <div>Loading...</div>
    return <>
        <AutomationSteps step={1}/>
        <Formik initialValues={ {
            triggerTypeId: automation.trigger ? automation.trigger.type.id : ''
        } } onSubmit={submit}>{
            props => <Form>
        <div className={"flex place-content-end w-full"}>
            <button type={"submit"} className={"btn btn-primary"}>Next</button>
        </div>
        <SelectInput options={triggerTypes}
                     key={"my-select"}
                     name={"triggerTypeId"}
                     defaultDisplay={"Select a Trigger Type"}
                     defaultDisplayValue={""}
                     label={"Trigger Type"}
                     optionValueField={"id"}
                     optionDisplayField={"name"} />    </Form>}</Formik>

    </>
}