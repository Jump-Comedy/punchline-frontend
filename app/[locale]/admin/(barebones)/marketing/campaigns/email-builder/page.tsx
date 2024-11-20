"use client";
import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ReadonlyURLSearchParams } from "next/dist/client/components/navigation";
import {
  useCreateCampaignMutation,
  useLazyGetCampaignQuery,
  useLazyGetTemplateQuery,
  useUpdateCampaignEmailContentMutation,
} from "@store/apiSlice";
import { FilterStrategy, SendStrategy } from "@models/models";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useAppDispatch } from "@store/store";
import { setIsLoading } from "@store/site-slice";
import HtmlBuilder2 from "@components/html-builder2";
import { TemplateValues } from "@components/template-form-fields";
import TemplateFormFields2 from "@components/template-form-fields2";
import { useErrorHandler } from "@hooks/error-handler";
import { useCreateTemplateMutation } from "@store/adsSlice";

export default function Page() {
  const [createTemplate] = useCreateTemplateMutation();
  const [getCampaign] = useLazyGetCampaignQuery();
  const [getTemplate2] = useLazyGetTemplateQuery();
  const [createCampaign] = useCreateCampaignMutation();
  const [updateCampaignEmailContent] = useUpdateCampaignEmailContentMutation();
  const account = useSelector(selectAccount);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const searchParams = useSearchParams() as ReadonlyURLSearchParams;
  const templateId = searchParams.get("templateId");
  const campaignId = searchParams.get("campaignId");
  const [design, setDesign] = useState<string>();
  const [title, setTitle] = useState<string>();
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [templateDesignAndHtml, setTemplateDesignAndHtml] = useState<{
    html: string;
    design: any;
  }>();

  useEffect(() => {
    dispatch(setIsLoading(true));
  }, [dispatch]);

  const saveAsTemplate = useErrorHandler(
    async (values: TemplateValues) => {
      if (!templateDesignAndHtml) return;
      values.text = templateDesignAndHtml.html;
      values.editorContent = JSON.stringify(templateDesignAndHtml.design);
      await createTemplate({
        name: values.name,
        account_id: values.accountId as string,
        type_identifier: "campaign-template",
        text: templateDesignAndHtml.html,
        editor_content: JSON.stringify(templateDesignAndHtml.design),
      }).unwrap();
      setShowSaveModal(false);
      setTemplateDesignAndHtml(undefined);
    },
    {
      successMessage:
        "Successfully saved the current design as a template. You can access these templates under 'Templates' and use them to start new campaigns. Any further changes to this design will not be saved in the template (unless you hit Save Template again).",
    },
  );

  const next = async (design: any, html: string) => {
    if (!campaignId) {
      const result = await createCampaign({
        filterStrategy: FilterStrategy.SEND_TO_ALL,
        sendStrategy: SendStrategy.SEND_NOW,
        accountId: account?.id,
        editorContent: JSON.stringify(design),
        body: html,
        subscriberFilters: [],
        schedule: {
          payloads: [],
        },
      }).unwrap();
      router.push(
        `/admin/marketing/campaigns/${result.id}?cache=${Math.random()}`,
      );
    } else {
      const result = await updateCampaignEmailContent({
        id: campaignId,
        editorContent: JSON.stringify(design),
        body: html,
      }).unwrap();
      router.push(
        `/admin/marketing/campaigns/${result.id}?cache=${Math.random()}`,
      );
    }
  };

  useEffect(() => {
    const onReady = async () => {
      if (templateId) {
        const t = await getTemplate2(templateId).unwrap();
        setTitle(t.name);
        setDesign(t.editorContent);
      }
      if (campaignId) {
        const c = await getCampaign(campaignId).unwrap();
        setTitle(c.name);
        setDesign(c.editorContent);
      }
      if (!templateId && !campaignId) {
        setTitle("New Campaign");
        setDesign(`{"content":[],"root":{"props":{}},"zones":{}}`);
      }
      dispatch(setIsLoading(false));
    };
    onReady();
  }, [campaignId, templateId]);

  if (!design) return <div>Loading...</div>;
  return (
    <div>
      <HtmlBuilder2
        back_label={"Back to Campaigns"}
        onBack={() => router.push("/admin/marketing/campaigns")}
        title={title}
        initial_data={design}
        onSave={next}
        onTemplateSave={(design: any, html: string) => {
          setTemplateDesignAndHtml({ design, html });
          setShowSaveModal(true);
        }}
      />

      <dialog className={`modal ${showSaveModal ? "modal-open" : ""}`}>
        <div className="modal-box">
          <h3 className="font-bold text-lg">Save Template</h3>
          <p>
            This will save the design exactly as it is at this moment as a
            template. You can later use this template to create campaigns.
          </p>
          <TemplateFormFields2
            initialValues={{
              text: "",
              name: "",
              accountId: "",
              type: "campaign-template",
            }}
            onSubmit={saveAsTemplate}
            onClose={() => setShowSaveModal(false)}
          />
        </div>
      </dialog>
    </div>
  );
}
