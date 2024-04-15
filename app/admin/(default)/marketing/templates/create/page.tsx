"use client";
import TemplateFormFields, {
  TemplateValues,
} from "../../../../../../components/template-form-fields";
import { ToastContainer } from "react-toastify";
import { FormModes } from "../../../../../../models/models";
import { PageName } from "../../../../../../components/page-name";
import * as React from "react";
import { CampaignTemplatePreamble } from "../../../../../../components/campaign-template-preamble";
import { MarketingTabs } from "../../../../../../components/mailing-list-tabs";
import { useCreateTemplateMutation } from "../../../../../../store/apiSlice";
import { useToastErrorHandler } from "../../../../../../hooks/toast-error-handler";

export default function Page() {
  const [createGigSheet] = useCreateTemplateMutation();

  const addTemplateHandler = useToastErrorHandler(
    async (values: TemplateValues) => {
      await createGigSheet({ ...values, type: "campaign-template" }).unwrap();
      window.location.replace("/admin/marketing/templates/");
    },
    "Successfully created template",
  );

  return (
    <>
      <MarketingTabs activeId={"templates"} />
      <PageName title={"Create Template"} />
      <CampaignTemplatePreamble />
      <TemplateFormFields
        mode={FormModes.CREATE}
        initialValues={{
          type: "campaign-template",
          name: "",
          text: "",
          accountId: "",
        }}
        onSubmit={addTemplateHandler}
        submitButtonText={"Add"}
      />
      <ToastContainer />
    </>
  );
}
