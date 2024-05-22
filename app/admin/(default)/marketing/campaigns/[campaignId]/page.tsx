"use client";
import { useUpdateCampaignMutation } from "../../../../../../store/apiSlice";
import { toast, ToastContainer } from "react-toastify";
import CampaignFormFields, {
  CampaignValues,
} from "../../../../../../components/campaign-form-fields";
import * as React from "react";
import CampaignSteps from "../../../../../../components/campaign-steps";
import { toastOptions } from "../../../../../../utils/toast-options";
import useCampaignInitialValues from "../../../../../../hooks/campaign-initial-values";
import { Form, Formik } from "formik";
import Link from "next/link";
import { FaAngleDoubleLeft, FaAngleDoubleRight } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { selectAccount } from "../../../../../../store/account-slice";
import { useToastErrorHandler } from "../../../../../../hooks/toast-error-handler";
import { useUpdateCampaignLabelsMutation } from "@store/adsSlice";

export default function Page({ params }: any) {
  const [updateCampaign] = useUpdateCampaignMutation();
  const account = useSelector(selectAccount);
  const initialValues = useCampaignInitialValues(params.campaignId);
  const [updateCampaignLabels] = useUpdateCampaignLabelsMutation();

  const router = useRouter();

  const saveChanges = useToastErrorHandler(
    async (values: CampaignValues, nextAction: string) => {
      values.accountId = account?.id;
      const campaignResult = await updateCampaign(values).unwrap();
      await updateCampaignLabels({
        campaign_id: values.id as string,
        included_label_ids: values.included_labels
          ? values.included_labels.map((v) => v.id)
          : [],
        excluded_label_ids: values.excluded_labels
          ? values.excluded_labels.map((v) => v.id)
          : [],
      }).unwrap();
      if (nextAction === "exit") {
        router.push("/admin/marketing/campaigns");
      } else if (nextAction === "next") {
        router.push(
          `/admin/marketing/campaigns/${campaignResult.id}/review?cache=${Math.random()}`,
        );
      } else if (nextAction === "design") {
        router.push(
          `/admin/marketing/campaigns/email-builder?campaignId=${campaignResult.id}`,
        );
      } else if (nextAction === "product-promo") {
        router.push(`/admin/events/`);
      }
    },
  );

  if (!initialValues) return <div>Loading...</div>;
  return (
    <div>
      <CampaignSteps step={3} />
      <ToastContainer />
      <Formik
        enableReinitialize={true}
        initialValues={initialValues}
        onSubmit={() => undefined}
      >
        {(props) => (
          <Form>
            <div className={"flex gap-4 my-1 p-2 bg-gray-200 rounded-xl"}>
              <div className={"grow flex gap-x-4"}>
                <div className={"grow"}>
                  <Link
                    href={`/admin/marketing/campaigns/email-builder?campaignId=${initialValues.id}`}
                    className={"btn btn-primary"}
                  >
                    <FaAngleDoubleLeft /> Back
                  </Link>
                </div>
                <div className={"flex grow place-content-end"}>
                  <button
                    onClick={() => saveChanges(props.values, "exit")}
                    type={"button"}
                    className={"btn btn-ghost"}
                  >
                    Save Changes & Send Later
                  </button>
                  <button
                    onClick={() => saveChanges(props.values, "next")}
                    type={"button"}
                    className={"btn btn-primary"}
                  >
                    Save Changes & Review Email <FaAngleDoubleRight />
                  </button>
                </div>
              </div>
            </div>
            <CampaignFormFields
              formProps={props}
              initialValues={initialValues}
            />
          </Form>
        )}
      </Formik>
    </div>
  );
}
