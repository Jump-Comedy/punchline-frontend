"use client"
import {useGetActionTypesQuery, useGetAutomationQuery} from "../../../../../../store/apiSlice";
import AutomationSteps from "../../../../../../components/automation-steps";
import {Form, Formik} from "formik";
import {SelectInput} from "../../../../../../components/forms/select-input";
import {useToastErrorHandler} from "../../../../../../hooks/toast-error-handler";
import {useRouter} from "next/navigation";

export default function Page({params}: any) {
    const {data: automation} = useGetAutomationQuery(params.automationId)
    const {data: actionTypes} = useGetActionTypesQuery()
    const router = useRouter()
    const submit = useToastErrorHandler(async (values: {actionTypeId: string}) => {
        router.push(`/admin/automations/${params.automationId}/action-details?actionTypeId=${values.actionTypeId}`)
    })
    if (!automation) return <div>Loading...</div>
     if (!actionTypes || !automation) return <div>Loading...</div>
    return <>
        <AutomationSteps step={3}/>
        <Formik initialValues={ {
            actionTypeId: automation.action ? automation.action.type.id : ''
        } } onSubmit={submit}>{
            props => <Form>
                <div className={"flex place-content-end w-full"}>
                    <button type={"submit"} className={"btn btn-primary"}>Next</button>
                </div>
                <SelectInput options={actionTypes}
                             name={"actionTypeId"}
                             defaultDisplay={"Select an Action Type"}
                             defaultDisplayValue={""}
                             label={"Action Type"}
                             optionValueField={"id"}
                             optionDisplayField={"name"} />    </Form>}</Formik>

    </>
}