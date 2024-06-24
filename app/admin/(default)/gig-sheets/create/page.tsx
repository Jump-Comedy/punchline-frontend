"use client";
import TemplateFormFields, {
  TemplateValues,
} from "../../../../../components/template-form-fields";
import { FormModes } from "../../../../../models/models";
import { PageName } from "../../../../../components/page-name";
import * as React from "react";
import { GigSheetFormFieldsPreamble } from "../../../../../components/gig-sheet-form-fields-preamble";
import { useCreateTemplateMutation } from "../../../../../store/apiSlice";
import toast from "react-hot-toast";

export default function Page() {
  const [createTemplate] = useCreateTemplateMutation();

  const addGigSheetTemplateHandler = async (values: TemplateValues) => {
    try {
      await createTemplate({ ...values, type: "gig-sheet" }).unwrap();
      toast.success("Successfully created gig sheet");
    } catch (e: any) {
      toast.error("Could not create gig sheet");
    }
  };

  return (
    <>
      <PageName title={"Create Gig Sheet"} />
      <GigSheetFormFieldsPreamble />
      <TemplateFormFields
        mode={FormModes.CREATE}
        initialValues={{ type: "gig-sheet", name: "", text: "", accountId: "" }}
        onSubmit={addGigSheetTemplateHandler}
        submitButtonText={"Add"}
      />
    </>
  );
}
