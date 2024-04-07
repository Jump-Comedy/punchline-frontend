"use client";
import { PageNameNew } from "@components/page-name-new";
import { Form, Formik } from "formik";
import { SelectInput } from "@components/forms/select-input";
import SelectMetaCities from "@components/forms/select-meta-cities";
import React, { useEffect, useState } from "react";
import {
  useGetAdPlatformCampaignQuery,
  useLazyGetMetaCustomAudiencesQuery,
} from "@store/adsSlice";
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
import AudienceBuilder from "@components/audience-builder";
import SelectMetaCountries from "@components/forms/select-meta-countries";
import BreadcrumbsWrapper from "@components/breadcrumbs/breadcrumbs-wrapper";
import BreadcrumbsLink from "@components/breadcrumbs/breadcrumbs-link";
import BreadcrumbsLastItem from "@components/breadcrumbs/breadcrumbs-last-item";
import useMetaCampaign from "@hooks/meta-campaign";

type Inputs = {
  platform_ids: string[];
  countries: MetaCountry[];
  cities: MetaCity[];
  interests: MetaInterest[];
  custom_audience_ids: string;
};
export default function Page({ params }: any) {
  const { data: adPlatformCampaign } = useGetAdPlatformCampaignQuery(
    params.adPlatformCampaignId,
  );
  const [getMetaCustomAudiences] = useLazyGetMetaCustomAudiencesQuery();
  const [metaCustomAudiences, setMetaCustomAudiences] = useState<any[]>();
  const router = useRouter();
  const [initialValues, setInitialValues] = useState<Inputs>();
  const { meta_campaign } = useMetaCampaign(params.adPlatformCampaignId);
  const dispatch = useAppDispatch();
  const metaCreateAdSetState = useSelector(selectMetaCreateAdSetState);
  const [refetchCustomAudiences, setRefetchCustomAudiences] = useState(0);
  const [showAudienceBuilder, setShowAudienceBuilder] = useState(false);

  useEffect(() => {
    if (!adPlatformCampaign) return;
    getMetaCustomAudiences(adPlatformCampaign.ad_platform_account.id).then(
      (r) => setMetaCustomAudiences(r.data),
    );
  }, [adPlatformCampaign, refetchCustomAudiences, getMetaCustomAudiences]);
  useEffect(() => {
    if (!metaCreateAdSetState) return;
    setInitialValues({
      platform_ids: metaCreateAdSetState.platform_ids,
      custom_audience_ids: metaCreateAdSetState.custom_audience_ids.length
        ? metaCreateAdSetState.custom_audience_ids[0]
        : "",
      cities: metaCreateAdSetState.cities,
      interests: metaCreateAdSetState.interests,
      countries: metaCreateAdSetState.countries,
    });
  }, [metaCreateAdSetState]);
  if (
    !metaCustomAudiences ||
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

            <SelectMetaInterests
              value={props.values.interests}
              onChange={(val: MetaInterest[]) => {
                props.setFieldValue("interests", val);
              }}
              adPlatformAccountId={adPlatformCampaign.ad_platform_account.id}
            />

            <div className={"flex gap-x-2 items-end"}>
              {metaCustomAudiences.length == 0 ? (
                <div>No custom audiences exist.</div>
              ) : (
                <SelectInput
                  defaultDisplay={"Select an Audience"}
                  defaultDisplayValue={""}
                  label={"Select Audience"}
                  options={metaCustomAudiences}
                  name={"custom_audience_ids"}
                  optionValueField={"id"}
                  optionDisplayField={"name"}
                />
              )}
              <div className={"pb-2"}>
                <button
                  type={"button"}
                  className={"btn btn-primary btn-sm"}
                  onClick={() => setShowAudienceBuilder(true)}
                >
                  Create New Audience
                </button>
              </div>
            </div>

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

      {showAudienceBuilder && (
        <dialog className={`modal ${showAudienceBuilder ? "modal-open" : ""}`}>
          <div className="modal-box h-full">
            <h3 className="font-bold text-lg">Create Audience</h3>
            <AudienceBuilder
              adPlatformAccountId={adPlatformCampaign.ad_platform_account.id}
              onCancel={() => setShowAudienceBuilder(false)}
              onCreate={() => {
                setRefetchCustomAudiences((r) => r + 1);
                setShowAudienceBuilder(false);
              }}
            />
          </div>
        </dialog>
      )}
    </div>
  );
}
