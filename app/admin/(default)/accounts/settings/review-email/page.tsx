"use client"
import {PageName} from "../../../../../../components/page-name";
import {Form, Formik} from "formik";
import {TextInput} from "../../../../../../components/forms/text-input";
import HtmlBuilder from "../../../../../../components/html-builder";
import * as React from "react";
import {useCallback, useEffect, useState} from "react";
import {useSelector} from "react-redux";
import {selectAccount} from "../../../../../../store/account-slice";
import {useLazyGetAccountQuery, useSaveReviewEmailMutation} from "../../../../../../store/apiSlice";
import {HtmlExport} from "react-email-editor";
import {Account, ReviewEmailStrategy} from "../../../../../../models/models";
import {SelectInput} from "../../../../../../components/forms/select-input";
import {REVIEW_EMAIL_STRATEGIES} from "../../../../../../utils/reference";
import {toast, ToastContainer} from "react-toastify";
import {toastOptions} from "../../../../../../utils/toast-options";
import {AccountSettingsTab} from "../../../../../../components/account-settings-tab";

export type ReviewEmailValues = {
    reviewEmailSubject: string
    reviewEmailEditorContent?: string // as it can't be part of initial values
    reviewEmailBody?: string
    reviewEmailStrategy: ReviewEmailStrategy
    accountId: string
}
export default function Page() {
    const storedAccount = useSelector(selectAccount)
    const [account, setAccount] = useState<Account>()
    const [editor, setEditor] = useState()
    const [saveReviewEmail] = useSaveReviewEmailMutation()
    const [getAccount] = useLazyGetAccountQuery()
    const save = async (values: ReviewEmailValues) => {
        // @ts-ignore
        editor.exportHtml(async (data: HtmlExport) => {
            const {design, html} = data;
            values.reviewEmailBody = html
            values.reviewEmailEditorContent = JSON.stringify(design)
            try {
                await saveReviewEmail(values).unwrap()
                toast.success("Saved email", toastOptions)
                getAccount(account?.id as string).then(r => {
                    setAccount(r.data)
                    if (r.data?.reviewEmailEditorContent) {
                        // @ts-ignore
                        editor.loadDesign(JSON.parse(r.data?.reviewEmailEditorContent))
                    }
                })
            } catch (e: any) {
                toast.warning(e.data.error[0], toastOptions)
            }
        })
    }
    const onReady = useCallback(async (editor: any) => {
        setEditor(editor)
        if (!account) return
        if (account.reviewEmailEditorContent) {
            // @ts-ignore
            editor.loadDesign(JSON.parse(account.reviewEmailEditorContent))
        }
    }, [account]);

    useEffect(() => {
        if (!storedAccount) return
        getAccount(storedAccount.id).then(r => setAccount(r.data))
    }, [account, storedAccount])

    if (!account) return <div>Loading...</div>

    return <>
        <ToastContainer/>
        <AccountSettingsTab activeId={"review-email"}/>
        <PageName title={"Review Email Settings"}/>
        <p className={"mb-2"}>
            Please enter the following code somewhere in
            your email: <strong>RATINGS_WIDGET</strong> (that is where the rating widget will appear along with
            links to any comic socials).
        </p>
        <Formik initialValues={ {
            accountId: account.id,
            reviewEmailStrategy: account.reviewEmailStrategy,
            reviewEmailSubject: account.reviewEmailSubject
        } }  onSubmit={save}>{props =>
            <Form>
                <div className={"flex flex-col gap-y-4 max-w-xl"}>
                <SelectInput label={"Review Email Type"} name={`reviewEmailStrategy`} optionDisplayField="name"
                             optionValueField="id" options={REVIEW_EMAIL_STRATEGIES}/>
                <TextInput label={"Subject"} name={"reviewEmailSubject"}/>
                <div>
                    <HtmlBuilder onReady={onReady}/>
                </div>
                <div>
                    <button className={"btn btn-primary"}>Save</button>
                </div>
                </div>
            </Form>
        }</Formik>




    </>
}