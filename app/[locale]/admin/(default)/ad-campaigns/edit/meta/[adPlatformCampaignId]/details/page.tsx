"use client";
import { PageNameNew } from "@components/page-name-new";
import React, { useEffect, useState, use } from "react";
import { Form, Formik } from "formik";
import { SelectInput } from "@components/forms/select-input";
import SelectMetaTimes from "@components/forms/select-meta-times";
import SelectMetaBudget from "@components/forms/select-meta-budget";
import {
  useCreateMetaAdSetMutation,
  useGetAdPlatformCampaignQuery,
  useLazyGetMetaAdPixelsQuery,
} from "@store/adsSlice";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import {
  fromUtcString,
  selectMetaCreateAdSetState,
  toUtcString,
} from "@store/meta-create-ad-set-slice";
import dayjs from "dayjs";
import { useErrorHandler } from "@hooks/error-handler";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import useMetaCampaign from "@hooks/meta-campaign";
import { fromCentsToDollars, fromDollarsToCents } from "@utils/price";

dayjs.extend(require("dayjs/plugin/utc"));
dayjs.extend(require("dayjs/plugin/timezone"));
type Inputs = {
  pixel_id: string;
  start_time: Date | null;
  end_time: Date | null;
  budget_type: string;
  bid_amount: number;
  budget_amount: number;
  bid_strategy: string;
};
export default function Page(props0: any) {
  const params = use(props0.params);
  const { data: adPlatformCampaign } = useGetAdPlatformCampaignQuery(
    params.adPlatformCampaignId,
  );
  const [metaAdPixels, setMetaAdPixels] = useState<any[]>();
  const [getMetaAdPixels] = useLazyGetMetaAdPixelsQuery();
  const router = useRouter();
  const [initialValues, setInitialValues] = useState<Inputs>();
  const { meta_campaign } = useMetaCampaign(params.adPlatformCampaignId);
  const metaCreateAdSetState = useSelector(selectMetaCreateAdSetState);
  const [createMetaAdSet] = useCreateMetaAdSetMutation();
  useEffect(() => {
    if (!adPlatformCampaign) return;
    getMetaAdPixels(adPlatformCampaign.ad_platform_account.id).then((r) => {
      setMetaAdPixels(r.data.data);
    });
  }, [adPlatformCampaign, getMetaAdPixels]);
  useEffect(() => {
    if (!metaCreateAdSetState) return;
    if (!initialValues) {
      setInitialValues({
        pixel_id: metaCreateAdSetState.pixel_id,
        start_time: fromUtcString(metaCreateAdSetState.start_time),
        end_time: fromUtcString(metaCreateAdSetState.end_time),
        budget_type: metaCreateAdSetState.budget_type,
        budget_amount: fromCentsToDollars(metaCreateAdSetState.budget_amount),
        bid_amount: fromCentsToDollars(metaCreateAdSetState.bid_amount),
        bid_strategy: metaCreateAdSetState.bid_strategy,
      });
    }
  }, [metaCreateAdSetState, initialValues]);

  const createMetaAdSetHandler = useErrorHandler(async (values: Inputs) => {
    const ad_set_id = await createMetaAdSet({
      ...metaCreateAdSetState,
      ...values,
      budget_amount: fromDollarsToCents(values.budget_amount),
      bid_amount: fromDollarsToCents(values.bid_amount),
      start_time: toUtcString(values.start_time),
      end_time: toUtcString(values.end_time),
      ad_platform_campaign_id: Number(params.adPlatformCampaignId),
      bid_strategy: values.bid_strategy,
    }).unwrap();

    window.location.href = `/admin/ad-campaigns/edit/meta/${params.adPlatformCampaignId}/ad-sets/${ad_set_id}/targeting`;
  });
  if (
    !metaAdPixels ||
    !initialValues ||
    !metaCreateAdSetState ||
    !adPlatformCampaign ||
    !meta_campaign
  )
    return <div>Loading...</div>;
  return (
    <>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/ad-campaigns"} text={"Campaigns"} />
        <BreadcrumbsLink
          href={`/admin/ad-campaigns/edit/meta/${adPlatformCampaign.id}/campaign-details`}
          text={`${meta_campaign.name} Details`}
        />
        <BreadcrumbsLink
          href={`/admin/ad-campaigns/edit/meta/${adPlatformCampaign.id}/targeting`}
          text={`Targeting`}
        />
        <BreadcrumbsLastItem text={"Ad Set Details"} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Select Details"} />
      <Formik initialValues={initialValues} onSubmit={createMetaAdSetHandler}>
        {(props) => (
          <Form className={"flex flex-col gap-y-4"}>
            {meta_campaign.objective === "OUTCOME_SALES" && (
              <SelectInput
                label={"Select Pixel"}
                defaultDisplayValue={""}
                defaultDisplay={"Select Pixel"}
                options={metaAdPixels}
                name={"pixel_id"}
                optionValueField={"id"}
                optionDisplayField={(item: any) => `${item.name} - ${item.id}`}
              />
            )}

            <SelectMetaTimes props={props} />

            <SelectMetaBudget props={props} />

            <div className={"flex justify-center gap-x-4"}>
              <button
                type={"button"}
                onClick={() => {
                  router.push(
                    `/admin/ad-campaigns/edit/meta/${params.adPlatformCampaignId}/targeting`,
                  );
                }}
                className={"btn btn-primary"}
              >
                Back
              </button>
              <button type={"submit"} className={"btn btn-primary"}>
                Next
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
}
