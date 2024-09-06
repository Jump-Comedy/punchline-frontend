import { Form, Formik } from "formik";
import * as React from "react";
import SubmitCancelActions from "@components/submit-cancel-actions";
import { TextInput } from "@components/forms/text-input";
import { useErrorHandler } from "@hooks/error-handler";
import { useCloneMetaCampaignMutation } from "@store/adsSlice";
import { useState } from "react";

export default function MetaCloneCampaign(props: {
  name: string;
  meta_campaign_id: string;
  ad_platform_account_id: string;
  onSuccess: () => void;
  onCancel: () => void;
}) {
  const [clone] = useCloneMetaCampaignMutation();
  const [submitting, setSubmitting] = useState(false);

  const handleCloneCampaign = useErrorHandler(
    async (values) => {
      setSubmitting(true);
      await clone({
        name: values.name,
        meta_campaign_id: props.meta_campaign_id,
        ad_platform_account_id: props.ad_platform_account_id,
      }).unwrap();
      setSubmitting(false);
      props.onSuccess();
    },
    {
      successMessage: "Cloned successfully",
      onErrorHandler: () => setSubmitting(false),
    },
  );
  return (
    <div className={`modal modal-open`}>
      <div className="modal-box">
        <h3 className="text-xl mb-4" id="modal-title">
          Clone Campaign
        </h3>
        <Formik
          onSubmit={handleCloneCampaign}
          initialValues={{ name: props.name }}
        >
          <Form>
            <div className={"flex flex-col gap-y-6"}>
              <TextInput label={"Name"} name={"name"} />
              <div>
                <SubmitCancelActions
                  onCancel={() => props.onCancel()}
                  submitting={submitting}
                />
              </div>
            </div>
          </Form>
        </Formik>
      </div>
    </div>
  );
}
