"use client";
import { useUpdateCampaignMutation } from "@store/apiSlice";
import CampaignFormFields, {
  CampaignValues,
} from "@components/campaign-form-fields";
import * as React from "react";
import CampaignSteps from "@components/campaign-steps";
import useCampaignInitialValues from "@hooks/campaign-initial-values";
import { Form, Formik } from "formik";
import Link from "next/link";
import { FaAngleDoubleLeft, FaAngleDoubleRight } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { useErrorHandler } from "@hooks/error-handler";
import { useUpdateCampaignAmplifyMutation } from "@store/adsSlice";
import useLiveViewUrl from "@hooks/create-liveview-url";
import UpdateMailingList from "@components/puck/page-builder/components/update-mailing-list";

export default function Page({ params }: any) {
  const [updateCampaign] = useUpdateCampaignMutation();
  const account = useSelector(selectAccount);
  const initialValues = useCampaignInitialValues(params.campaignId);
  const [updateCampaignAmplify] = useUpdateCampaignAmplifyMutation();
  const { createLiveViewUrl } = useLiveViewUrl();

  const router = useRouter();

  const saveChanges = useErrorHandler(
    async (values: CampaignValues, nextAction: string) => {
      values.accountId = account?.id;
      const campaignResult = await updateCampaign(values).unwrap();
      await updateCampaignAmplify({
        campaign_id: values.id as string,
        included_variant_ids: values.included_variants
          ? values.included_variants.map((v) => v.id)
          : [],
        included_label_ids: values.included_labels
          ? values.included_labels.map((v) => v.id)
          : [],
        excluded_label_ids: values.excluded_labels
          ? values.excluded_labels.map((v) => v.id)
          : [],
      }).unwrap();
      if (nextAction === "exit") {
        router.push(createLiveViewUrl("/live/admin/email-campaigns"));
      } else if (nextAction === "next") {
        router.push(
          `/admin/marketing/campaigns/${campaignResult.id}/review?cache=${Math.random()}`,
        );
      } else if (nextAction === "design") {
        router.push(
          `/admin/marketing/campaigns/email-builder?campaignId=${campaignResult.id}`,
        );
      } else if (nextAction === "product-promo") {
        router.push(createLiveViewUrl(`/live/events`));
      }
    },
  );

  if (!initialValues) return <div>Loading...</div>;
  return (
    <div>
      <CampaignSteps step={3} />
      <UpdateMailingList
        campaign_id={initialValues.id as string}
        mailing_list_id={initialValues.mailing_list_id as string}
      />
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
