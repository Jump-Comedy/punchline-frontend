"use client";
import { useSearchParams } from "next/navigation";
import { ReadonlyURLSearchParams } from "next/dist/client/components/navigation";
import {
  useLazyGetTemplateQuery,
  useParseTemplateMutation,
  useSendHtmlEmailMutation,
} from "@store/apiSlice";
import { Form, Formik } from "formik";
import { TextInput } from "@components/forms/text-input";
import * as React from "react";
import { useEffect, useState } from "react";
import { PageName } from "@components/page-name";
import { addError, addSuccess, clearMessages } from "@store/messages-slice";
import { useAppDispatch } from "@store/store";
import { getVariantShowtimeOnly } from "@components/variant-info";
import { CheckboxInput } from "@components/forms/checkbox-input";
import { EventTabs } from "@components/event-tabs";
import { Template } from "@models/models";
import AutoResizableIframe from "@components/auto-resizable-iframe";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import useProduct from "@hooks/product";
import useLiveViewUrl from "@hooks/create-liveview-url";

export default function Page({ params }: any) {
  const searchParams = useSearchParams() as ReadonlyURLSearchParams;
  const templateIds = searchParams.getAll("templateId");
  const { product } = useProduct(params.productId);
  const [parseTemplate] = useParseTemplateMutation();
  const [sendHtmlEmail] = useSendHtmlEmailMutation();
  const [getTemplate] = useLazyGetTemplateQuery();
  const [previewText, setPreviewText] = useState("");
  const [mode, setMode] = useState("input-vars");
  const [showEmailModal, setShowEmailModal] = useState(false);
  const dispatch = useAppDispatch();
  const [sendEmailLoading, setSendEmailLoading] = useState(false);
  const [templateId, setTemplateId] = useState(templateIds[0]);
  const [gigSheetTemplate, setGigSheetTemplate] = useState<Template>();
  const { createLiveViewUrl } = useLiveViewUrl();

  useEffect(() => {
    if (!templateId) return;
    const load = async () => {
      setGigSheetTemplate(await getTemplate(templateId).unwrap());
    };
    load();
  }, [templateId, getTemplate]);

  const showPreview = async (values: any) => {
    try {
      const previewText = await parseTemplate({
        id: templateId,
        ...values,
      }).unwrap();
      setPreviewText(previewText);
      setMode("preview");
    } catch (e: any) {}
  };

  const sendEmail = async (values: any) => {
    dispatch(clearMessages());
    try {
      setSendEmailLoading(true);
      await sendHtmlEmail({
        ...values,
        content: previewText,
      }).unwrap();
      setSendEmailLoading(false);
      dispatch(
        addSuccess(
          "Email sent - you have been CC'd and any replies to the email will be sent to you.",
        ),
      );
      setMode("input-vars");
      setShowEmailModal(false);
    } catch (e: any) {
      setSendEmailLoading(false);
      dispatch(addError(e.errors));
    }
  };

  if (!gigSheetTemplate || !product || !createLiveViewUrl)
    return <div>Loading...</div>;
  return (
    <div>
      <EventTabs activeId={"gig-sheets"} product={product} />
      <BreadcrumbsWrapper>
        <BreadcrumbsLink
          href={createLiveViewUrl("/live/events")}
          text={"Manage Events"}
        />
        <BreadcrumbsLink
          href={createLiveViewUrl(`/live/admin/products/${product.id}/edit`)}
          text={"Edit Event"}
        />
        <BreadcrumbsLastItem text={`Create Gig Sheets for ${product.title}`} />
      </BreadcrumbsWrapper>
      <PageName title={"Generate Gig Sheet"} />
      {templateIds.length > 1 && (
        <div className={"flex gap-x-4"}>
          {templateIds.map((t, idx) => (
            <button
              key={t}
              className={"btn btn-sm btn-accent"}
              onClick={() => {
                setMode("input-vars");
                setTemplateId(t);
              }}
            >
              Gig Sheet {idx + 1}
            </button>
          ))}
        </div>
      )}
      {mode === "input-vars" && (
        <Formik
          enableReinitialize={true}
          initialValues={{}}
          onSubmit={showPreview}
        >
          <Form className={"flex flex-col gap-y-6"}>
            {gigSheetTemplate.allTemplateVariables.map((tv) => (
              <div key={tv.id ? tv.id : `${Math.random()}`}>
                {tv.type === "text" && (
                  <TextInput label={tv.name} name={tv.tagName} />
                )}
                {tv.type === "showtime" && (
                  <div className={"flex gap-x-2 items-center"}>
                    <div>{tv.name}</div>
                    {product.variants.map((pv, idx) => (
                      <CheckboxInput
                        key={pv.id}
                        label={getVariantShowtimeOnly(pv)}
                        /* the space is important for email formatting */
                        value={` ${getVariantShowtimeOnly(pv)}`}
                        name={`${tv.tagName}[${idx}]`}
                      />
                    ))}
                  </div>
                )}
                {tv.type === "participant" && (
                  <div className={"flex gap-x-2 items-center"}>
                    <div>{tv.name}</div>
                    {product.variants.map((v) =>
                      v.variantParticipants.map((pv, idx) => (
                        <CheckboxInput
                          key={pv.id}
                          label={pv.participant.name}
                          /* the space is important for email formatting */
                          value={` ${pv.participant.name}`}
                          name={`${tv.tagName}[${idx}]`}
                        />
                      )),
                    )}
                  </div>
                )}
              </div>
            ))}

            <div>
              <button type={"submit"} className={"btn btn-accent"}>
                Next
              </button>
            </div>
          </Form>
        </Formik>
      )}

      {mode === "edit-text" && (
        <div>
          <div className={"flex gap-4"}></div>

          <div className={"flex gap-4 justify-center"}>
            <button
              className={"btn btn-sm btn-primary"}
              onClick={() => setMode("preview")}
            >
              Preview
            </button>
          </div>

          <Formik initialValues={{ previewText }} onSubmit={showPreview}>
            <Form className={"flex flex-col gap-y-6"}>
              <TextInput
                onKeyUp={(e: any) => setPreviewText(e.target.value)}
                textarea={true}
                label={"Preview"}
                name={"previewText"}
              />
            </Form>
          </Formik>
        </div>
      )}

      {mode === "preview" && (
        <div className={"flex flex-col"}>
          <div className={"flex gap-4 justify-center"}>
            <button
              className={"btn btn-sm btn-primary"}
              onClick={() => setMode("edit-text")}
            >
              Edit HTML
            </button>
            <button
              onClick={() => setShowEmailModal(true)}
              className={"btn btn-sm btn-primary"}
            >
              Send Email
            </button>
            <button
              className={"btn btn-sm btn-warning"}
              onClick={() => setMode("input-vars")}
            >
              Reset
            </button>
          </div>
          <div className={"flex gap-4 my-4 justify-center"}>
            <p>This is a preview of the email that will be sent.</p>
          </div>
          <div className={"flex flex-col gap-y-6 bg-gray-100 p-10 rounded-xl"}>
            <AutoResizableIframe srcDoc={previewText} />
          </div>
        </div>
      )}

      <dialog className={`modal ${showEmailModal ? "modal-open" : ""}`}>
        <div className="modal-box">
          <Formik
            initialValues={{ subject: `Gig Sheet - ${product.title}` }}
            onSubmit={sendEmail}
          >
            <Form>
              <h3 className="font-bold text-lg">Send Email</h3>

              <div className={"flex flex-col gap-y-6"}>
                <TextInput label={"Subject"} name={"subject"} />
                <TextInput label={"Email"} name={"email"} />
              </div>

              <div className="modal-action">
                <button
                  className="btn"
                  type={"button"}
                  onClick={() => setShowEmailModal(false)}
                >
                  Close
                </button>
                <button className={"btn btn-primary"}>
                  {sendEmailLoading ? "Sending..." : "Send Email"}
                </button>
              </div>
            </Form>
          </Formik>
        </div>
      </dialog>
    </div>
  );
}
