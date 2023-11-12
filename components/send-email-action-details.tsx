import {useSelector} from "react-redux";
import {selectAccount} from "../store/account-slice";
import {useAddEmailActionToAutomationMutation, useGetAutomationQuery} from "../store/apiSlice";
import HtmlBuilder from "./html-builder";
import {useCallback, useState} from "react";
import {Form, Formik} from "formik";
import {useToastErrorHandler} from "../hooks/toast-error-handler";
import {HtmlExport} from "react-email-editor";
import {Automation} from "../models/models";
import {TextInput} from "./forms/text-input";
import {useRouter} from "next/navigation";

type SendEmailActionDetailsProps = {
    automationId: string
}

export type AddEmailActionValues = {
    accountId: string
    automationId: string
    emailFromName: string
    emailSubject: string
    emailEditorContent?: string
    emailBody?: string
}

export default function SendEmailActionDetails({automationId}: SendEmailActionDetailsProps) {
    const account = useSelector(selectAccount)
    const {data: automation} = useGetAutomationQuery(automationId)
    const [editor, setEditor] = useState()
    const [addEmailActionToAutomation] = useAddEmailActionToAutomationMutation()
    const router = useRouter()

    const save = useToastErrorHandler(async (values: AddEmailActionValues) => {
        // @ts-ignore
        editor.exportHtml(async (data: HtmlExport) => {
            const {design, html} = data;
            values.emailBody = html
            values.emailEditorContent = JSON.stringify(design)
            await addEmailActionToAutomation(values).unwrap()
            router.push("/admin/automations")

        });
    })

    function getActionValue(automation: Automation, fieldName: string): string {
        if (!automation?.action?.values) {
            return ""
        }
        const found = automation.action.values.find(v => v.fieldName === fieldName)
        return found ? found.fieldValue : ""
    }

    const onReady = useCallback((editor: any) => {
        if (!automation) return
        setEditor(editor)
        if (automation.action?.type.identifier === 'send-email') {
            const json = automation.action.values.find(v => v.fieldName === 'emailEditorContent')
            if (json) {
                editor.loadDesign(JSON.parse(json.fieldValue))
            }
        }
    }, [])

    if (!automation || !account) return <div>Loading...</div>
    return <div>
        <p>
            The below email is what will get sent when the trigger you specified happens.
        </p>
        <Formik initialValues={
            {
                accountId: account.id,
                emailSubject: getActionValue(automation, "emailSubject"),
                emailFromName: getActionValue(automation, "emailFromName"),
                automationId: automation.id,
            }
        } onSubmit={save}><Form className={"flex flex-col gap-y-4 max-w-md"}>
            <TextInput name={"emailSubject"} label={"Subject"}/>
            <TextInput name={"emailFromName"} label={"Email From Name"}/>
            <HtmlBuilder onReady={onReady}/>
            <div>
                <button className={"btn btn-primary"}>Save</button>
            </div>
        </Form></Formik>


    </div>


}