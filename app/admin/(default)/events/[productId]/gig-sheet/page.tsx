"use client"
import {useSearchParams} from "next/navigation";
import {ReadonlyURLSearchParams} from "next/dist/client/components/navigation";
import {
    useGetProductQuery,
    useGetTemplateQuery,
    useParseTemplateMutation,
    useSendHtmlEmailMutation
} from "../../../../../../store/apiSlice";
import {Form, Formik} from "formik";
import {TextInput} from "../../../../../../components/forms/text-input";
import * as React from "react";
import {useState} from "react";
import {PageName} from "../../../../../../components/page-name";
import {addError, addSuccess, clearMessages} from "../../../../../../store/messages-slice";
import {useAppDispatch} from "../../../../../../store/store";
import {SelectInput} from "../../../../../../components/forms/select-input";
import {ProductVariant} from "../../../../../../models/models";
import {getVariantDisplayTitle} from "../../../../../../components/variant-info";
import Link from "next/link";

export default function Page({params}: any) {
    const searchParams = useSearchParams() as ReadonlyURLSearchParams
    const templateId = searchParams.get("templateId") as string
    const {data: gigSheetTemplate} = useGetTemplateQuery(templateId)
    const {data: product} = useGetProductQuery(params.productId)
    const [parseTemplate] = useParseTemplateMutation()
    const [sendHtmlEmail] = useSendHtmlEmailMutation()
    const [previewText, setPreviewText] = useState("")
    const [mode, setMode] = useState("input-vars")
    const [showEmailModal, setShowEmailModal] = useState(false)
    const dispatch = useAppDispatch()
    const [sendEmailLoading, setSendEmailLoading] = useState(false)

    const showPreview = async (values: any) => {
        try {
            const previewText = await parseTemplate({id: templateId, ...values}).unwrap()
            setPreviewText(previewText)
            setMode("preview")
        } catch (e: any) {

        }
    }

    const sendEmail = async (values: any) => {
        dispatch(clearMessages())
        try {
            setSendEmailLoading(true)
            await sendHtmlEmail({
                ...values,
                content: previewText
            }).unwrap()
            setSendEmailLoading(false)
            dispatch(addSuccess("Email sent - you have been CC'd and any replies to the email will be sent to you."))
            setMode("input-vars")
            setShowEmailModal(false)
        } catch (e: any) {
            setSendEmailLoading(false)
            dispatch(addError(e.errors))
        }
    }

    if (!gigSheetTemplate || !product) return
    return <div>
        <div className="text-sm breadcrumbs mb-2">
            <ul>
                <li><Link href={"/admin/events"}>Manage Events</Link></li>
                <li>Create Gig Sheet for {product?.title}</li>
            </ul>
        </div>
        <PageName title={"Gig Sheet"}/>
        {mode === "input-vars" && <Formik initialValues={ {} } onSubmit={showPreview}>
            <Form className={"flex flex-col gap-y-6"}>
                {gigSheetTemplate.templateVariables.map(tv => <div id={tv.id}>
                    {tv.type === 'text' && <TextInput label={tv.name} name={tv.tagName} />}
                    {tv.type === 'showtime' &&
                        <SelectInput label={tv.name}
                                     name={tv.tagName} optionDisplayField={(v: ProductVariant) => getVariantDisplayTitle(v)}
                                     optionValueField={(v: ProductVariant) => getVariantDisplayTitle(v)}
                                     defaultDisplay="Select a Show"
                                     options={product.variants}/>

                    }
                </div>)}

                <div><button type={"submit"} className={"btn btn-accent"}>Next</button></div>
            </Form>
        </Formik>}

        {mode === "edit-text" && <div>
            <div className={"flex gap-4"}>
            </div>

            <div className={"flex gap-4 justify-center"}>
                <button className={"btn btn-sm btn-primary"} onClick={() => setMode("preview")}>Preview</button>
            </div>

            <Formik initialValues={ { previewText } } onSubmit={showPreview}>
            <Form className={"flex flex-col gap-y-6"}>
                <TextInput onKeyUp={(e: any) => setPreviewText(e.target.value)} textarea={true} label={"Preview"} name={"previewText"} />
            </Form>
        </Formik>


        </div>}

        {mode === "preview" && <div className={"flex flex-col"}>
            <div className={"flex gap-4 justify-center"}>
                <button className={"btn btn-sm btn-primary"} onClick={() => setMode("edit-text")}>Edit HTML</button>
                <button onClick={() => setShowEmailModal(true)} className={"btn btn-sm btn-primary"}>Send Email</button>
                <button className={"btn btn-sm btn-warning"} onClick={() => setMode("input-vars")}>Reset</button>
            </div>
            <div className={"flex gap-4 my-4 justify-center"}>
                <p>This is a preview of the email that will be sent.</p>
            </div>
            <div className={"flex flex-col gap-y-6 bg-gray-100 p-10 rounded-xl"}>
                <div dangerouslySetInnerHTML={ {__html: previewText } }/>
            </div>
        </div>}


        <dialog className={`modal ${showEmailModal ? 'modal-open' : ''}`}>
            <div  className="modal-box">
                <Formik initialValues={ { subject: `Gig Sheet - ${product.title}`} } onSubmit={sendEmail}>
                    <Form>
                <h3 className="font-bold text-lg">Send Email</h3>

                    <div className={"flex flex-col gap-y-6"}>
                        <TextInput label={"Subject"} name={"subject"} />
                        <TextInput label={"Email"} name={"email"} />
                    </div>

                <div className="modal-action">
                    <button className="btn" type={"button"} onClick={() => setShowEmailModal(false)}>Close</button>
                    <button className={"btn btn-primary"}>{sendEmailLoading ? 'Sending...' : 'Send Email'}</button>
                </div>
                    </Form>
                </Formik>
            </div>
        </dialog>
    </div>
}