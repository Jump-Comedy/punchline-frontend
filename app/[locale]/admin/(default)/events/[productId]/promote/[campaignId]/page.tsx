"use client";
import { useUpdateCampaignMutation } from "@store/apiSlice";
import CampaignFormFields, {
  CampaignValues,
} from "@components/campaign-form-fields";
import * as React from "react";
import useCampaignInitialValues from "@hooks/campaign-initial-values";
import { Form, Formik } from "formik";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import Link from "next/link";
import { FaAngleDoubleLeft, FaAngleDoubleRight } from "react-icons/fa";
import PromoteEventsHeader from "@components/promote-event-header";
import CampaignSteps from "@components/campaign-steps";
import { useUpdateCampaignAmplifyMutation } from "@store/adsSlice";
import { useErrorHandler } from "@hooks/error-handler";
import useProduct from "@hooks/product";
import UpdateMailingList from "@components/puck/page-builder/components/update-mailing-list";

export default function Page({ params }: any) {
  const { product } = useProduct(params.productId);
  const [updateCampaign] = useUpdateCampaignMutation();
  const [updateCampaignAmplify] = useUpdateCampaignAmplifyMutation();
  const initialValues = useCampaignInitialValues(params.campaignId);
  const router = useRouter();
  const account = useSelector(selectAccount);

  const update = useErrorHandler(async (values: CampaignValues) => {
    values.accountId = account?.id;
    const campaign = await updateCampaign(values).unwrap();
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
    router.push(`/admin/events/${product?.id}/promote/${campaign.id}/review`);
  });

  if (!initialValues || !product) return <div>Loading...</div>;
  return (
    <>
      <PromoteEventsHeader product={product} />
      <CampaignSteps step={3} skipDesignSelect={true} />
      <UpdateMailingList
        campaign_id={initialValues.id as string}
        mailing_list_id={initialValues.mailing_list_id as string}
      />
      <Formik
        enableReinitialize={true}
        initialValues={initialValues}
        onSubmit={update}
      >
        {(props) => (
          <Form>
            <div className={"flex gap-4 my-1 p-2 bg-gray-100 rounded-xl"}>
              <div className={"grow flex gap-x-4"}>
                <div className={"grow"}>
                  <Link
                    href={`/admin/events/${params.productId}/promote?campaignId=${params.campaignId}`}
                    className={"btn btn-primary"}
                  >
                    <FaAngleDoubleLeft /> Back
                  </Link>
                </div>
                <div className={"flex grow place-content-end"}>
                  <button type={"submit"} className={"btn btn-primary"}>
                    Next <FaAngleDoubleRight />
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
    </>
  );
}
