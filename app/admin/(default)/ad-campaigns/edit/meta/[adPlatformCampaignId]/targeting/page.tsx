"use client";
import { PageNameNew } from "@components/page-name-new";
import { Form, Formik } from "formik";
import SelectMetaCities from "@components/forms/select-meta-cities";
import React, { useEffect, useState } from "react";
import { useGetAdPlatformCampaignQuery } from "@store/adsSlice";
import SelectAdPlatformsInput from "@components/ad-campaigns/select-ad-platforms-input";
import { useRouter } from "next/navigation";
import { MetaCity, MetaCountry, MetaInterest } from "@models/ad-campaigns";
import {
  selectMetaCreateAdSetState,
  setMetaCreateAdSetTargeting,
} from "@store/meta-create-ad-set-slice";
import { useSelector } from "react-redux";
import { useAppDispatch } from "@store/store";
import SelectMetaInterests from "@components/forms/select-meta-interests";
import SelectMetaCountries from "@components/forms/select-meta-countries";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import useMetaCampaign from "@hooks/meta-campaign";
import { TextInput } from "@components/forms/text-input";
import MetaCustomAudienceWrapper from "@components/ad-campaigns/meta-custom-audience-wrapper";
import MetaSelectCustomAudience from "@components/ad-campaigns/meta-select-custom-audience";

type Inputs = {
  platform_ids: string[];
  countries: MetaCountry[];
  cities: MetaCity[];
  interests: MetaInterest[];
  custom_audience_ids: { id: string; name: string }[];
  excluded_custom_audience_ids: { id: string; name: string }[];
};
export default function Page({ params }: any) {
  const { data: adPlatformCampaign } = useGetAdPlatformCampaignQuery(
    params.adPlatformCampaignId,
  );
  const router = useRouter();
  const [initialValues, setInitialValues] = useState<Inputs>();
  const { meta_campaign } = useMetaCampaign(params.adPlatformCampaignId);
  const dispatch = useAppDispatch();
  const metaCreateAdSetState = useSelector(selectMetaCreateAdSetState);

  useEffect(() => {
    if (!metaCreateAdSetState) return;
    setInitialValues({
      platform_ids: metaCreateAdSetState.platform_ids,
      custom_audience_ids: metaCreateAdSetState.custom_audience_ids,
      excluded_custom_audience_ids:
        metaCreateAdSetState.excluded_custom_audience_ids,
      cities: metaCreateAdSetState.cities,
      interests: metaCreateAdSetState.interests,
      countries: metaCreateAdSetState.countries,
    });
  }, [metaCreateAdSetState]);
  if (
    !initialValues ||
    !metaCreateAdSetState ||
    !adPlatformCampaign ||
    !meta_campaign
  )
    return <div>Loading...</div>;
  return (
    <div>
      <BreadcrumbsWrapper>
        <BreadcrumbsLink href={"/admin/ad-campaigns"} text={"Campaigns"} />
        <BreadcrumbsLink
          href={`/admin/ad-campaigns/edit/meta/${adPlatformCampaign.id}/campaign-details`}
          text={`${meta_campaign.name} Details`}
        />
        <BreadcrumbsLastItem text={"Select Targeting"} />
      </BreadcrumbsWrapper>
      <PageNameNew title={"Select Target Audience"} />

      <Formik
        initialValues={initialValues}
        onSubmit={async (values: Inputs) => {
          dispatch(setMetaCreateAdSetTargeting(values));
          router.push(
            `/admin/ad-campaigns/edit/meta/${params.adPlatformCampaignId}/details`,
          );
        }}
      >
        {(props) => (
          <Form className={"flex flex-col gap-y-4"}>
            <div>
              <SelectAdPlatformsInput props={props} />
            </div>
            <SelectMetaCountries
              value={props.values.countries}
              label={"Select Countries"}
              onChange={(val: MetaCity[]) => {
                props.setFieldValue("countries", val);
              }}
              adPlatformAccountId={adPlatformCampaign.ad_platform_account.id}
            />
            <SelectMetaCities
              value={props.values.cities}
              label={"Select Cities"}
              onChange={(val: MetaCity[]) => {
                props.setFieldValue("cities", val);
              }}
              adPlatformAccountId={adPlatformCampaign.ad_platform_account.id}
            />
            <TextInput
              name={"radius"}
              label={"City Search Radius in Miles"}
              defaultValue={10}
            />
            <SelectMetaInterests
              value={props.values.interests}
              onChange={(val: MetaInterest[]) => {
                props.setFieldValue("interests", val);
              }}
              adPlatformAccountId={adPlatformCampaign.ad_platform_account.id}
            />
            <div className={"label-text"}>Included Custom Audiences</div>
            <MetaCustomAudienceWrapper
              customAudiences={props.values.custom_audience_ids}
              adPlatformCampaignId={adPlatformCampaign.id}
              onChange={(value) => {
                props.setFieldValue("custom_audience_ids", value);
              }}
            />
            <div className={"label-text"}>Excluded Custom Audiences</div>
            <MetaSelectCustomAudience
              customAudiences={props.values.excluded_custom_audience_ids}
              meta_ad_account_id={
                adPlatformCampaign.ad_platform_account
                  .external_ad_account_identifier
              }
              onChange={(value) => {
                props.setFieldValue("excluded_custom_audience_ids", value);
              }}
              render={0}
              adPlatformAccountId={adPlatformCampaign.ad_platform_account.id}
            />
            <div className={"flex justify-center gap-x-3"}>
              <button
                className={"btn btn-primary"}
                type={"button"}
                onClick={() => {
                  router.push(
                    `/admin/ad-campaigns/edit/meta/${params.adPlatformCampaignId}/campaign-name`,
                  );
                }}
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
    </div>
  );
}
