import React from "react";
import useMetaAdSet from "@hooks/meta-ad-set";
import dayjs from "dayjs";
import { fromUtcString, toUtcString } from "@store/meta-create-ad-set-slice";
import { TextInput } from "@components/forms/text-input";
import SelectMetaInterests from "@components/forms/select-meta-interests";
import { MetaCity, MetaInterest } from "@models/ad-campaigns";
import { EditableField } from "@components/forms/editable-field";
import SelectMetaCities from "@components/forms/select-meta-cities";
import { useUpdateMetaAdSetMutation } from "@store/adsSlice";
import SelectMetaTimes from "@components/forms/select-meta-times";
import {
  formatAmount,
  fromCentsToDollars,
  fromDollarsToCents,
} from "@utils/price";
import MetaAdSetStatus from "@components/ad-campaigns/meta-ad-set-status";
import { useErrorHandler } from "@hooks/error-handler";
import MetaCustomAudienceWrapper from "@components/ad-campaigns/meta-custom-audience-wrapper";

function hasCities(metaAdSet: any) {
  return metaAdSet.targeting.geo_locations?.cities?.length > 0;
}

function hasInterests(metaAdSet: any) {
  return metaAdSet.targeting.interests?.length > 0;
}

function hasCountries(metaAdSet: any) {
  return metaAdSet.targeting.geo_locations?.countries?.length > 0;
}

function hasLifetimeBudget(metaAdSet: any) {
  return metaAdSet.lifetime_budget !== "0";
}

function hasDailyBudget(metaAdSet: any) {
  return metaAdSet.daily_budget !== "0";
}

function hasEndTime(metaAdSet: any) {
  return !!metaAdSet.end_time;
}

export default function MetaAdSet({
  metaAdSetId,
  adPlatformAccountId,
  adPlatformCampaignId,
  showTargeting,
  showDetails,
}: {
  metaAdSetId: string;
  adPlatformAccountId: string;
  adPlatformCampaignId: number;
  showTargeting: boolean;
  showDetails: boolean;
}) {
  const { meta_ad_set, refetchMetaAdSet } = useMetaAdSet(
    adPlatformAccountId,
    metaAdSetId,
  );
  const [updateMetaAdSet] = useUpdateMetaAdSetMutation();

  const onNameSave = useErrorHandler(
    async (values: any) => {
      await updateMetaAdSet({
        field: "name",
        value: values.name,
        meta_ad_set_id: meta_ad_set.id,
        ad_platform_account_id: adPlatformAccountId,
      }).unwrap();
      refetchMetaAdSet();
    },
    { successMessage: "Saved name", showLoader: true },
  );

  const onTimeSave = useErrorHandler(
    async (values: any) => {
      await updateMetaAdSet({
        field: "start_end_times",
        value: {
          start_time: toUtcString(values.start_time),
          end_time: toUtcString(values.end_time),
        },
        meta_ad_set_id: meta_ad_set.id,
        ad_platform_account_id: adPlatformAccountId,
      }).unwrap();
      refetchMetaAdSet();
    },
    { successMessage: "Times saved", showLoader: true },
  );

  const onDailyBudgetSave = useErrorHandler(
    async (values: any) => {
      await updateMetaAdSet({
        field: "daily_budget",
        value: fromDollarsToCents(values.daily_budget),
        meta_ad_set_id: meta_ad_set.id,
        ad_platform_account_id: adPlatformAccountId,
      }).unwrap();
      refetchMetaAdSet();
    },
    { successMessage: "Daily budget saved", showLoader: true },
  );

  const onLifetimeBudgetSave = useErrorHandler(
    async (values: any) => {
      await updateMetaAdSet({
        field: "lifetime_budget",
        value: fromDollarsToCents(values.lifetime_budget),
        meta_ad_set_id: meta_ad_set.id,
        ad_platform_account_id: adPlatformAccountId,
      }).unwrap();
      refetchMetaAdSet();
    },
    { successMessage: "Lifetime budget saved", showLoader: true },
  );

  if (!meta_ad_set) return <div>Loading...</div>;
  return (
    <div className="overflow-x-auto">
      <table className="table table-lg">
        <tbody>
          {showDetails && (
            <>
              <tr>
                <th>Name</th>
                <td>
                  <EditableField
                    initialValues={{ name: meta_ad_set.name }}
                    display={meta_ad_set.name}
                    onSave={onNameSave}
                  >
                    {(props: any) => <TextInput name={"name"} />}
                  </EditableField>
                </td>
              </tr>
              <tr>
                <th>Status</th>
                <td>
                  <MetaAdSetStatus
                    status={meta_ad_set.status}
                    adPlatformAccountId={adPlatformAccountId}
                    metaAdSetId={meta_ad_set.id}
                    onSave={() => {
                      refetchMetaAdSet();
                    }}
                  />
                </td>
              </tr>
              <tr>
                <th>Start/End Times</th>
                <td>
                  <EditableField
                    initialValues={{
                      start_time: fromUtcString(meta_ad_set.start_time),
                      end_time: fromUtcString(meta_ad_set.end_time),
                    }}
                    display={
                      <div>
                        {dayjs(fromUtcString(meta_ad_set.start_time)).format(
                          "MMM DD, YYYY h:mm A",
                        )}

                        {hasEndTime(meta_ad_set) && (
                          <>
                            -{" "}
                            {dayjs(fromUtcString(meta_ad_set.end_time)).format(
                              "MMM DD, YYYY h:mm A",
                            )}
                          </>
                        )}
                      </div>
                    }
                    onSave={onTimeSave}
                  >
                    {(props: any) => (
                      <div>
                        <SelectMetaTimes props={props} />
                      </div>
                    )}
                  </EditableField>
                </td>
              </tr>
              <tr>
                <th>ID</th>
                <td>{meta_ad_set.id}</td>
              </tr>
              <tr>
                <th>Billing Event</th>
                <td>{meta_ad_set.billing_event}</td>
              </tr>
              <tr>
                <th>Bid Strategy</th>
                <td>{meta_ad_set.bid_strategy}</td>
              </tr>
              {hasDailyBudget(meta_ad_set) && (
                <tr>
                  <th>Daily Budget</th>
                  <td>
                    {" "}
                    <EditableField
                      initialValues={{
                        daily_budget: fromCentsToDollars(
                          meta_ad_set.daily_budget,
                        ),
                      }}
                      display={formatAmount("", meta_ad_set.daily_budget)}
                      onSave={onDailyBudgetSave}
                    >
                      {(props: any) => <TextInput name={"daily_budget"} />}
                    </EditableField>
                  </td>
                </tr>
              )}
              {hasLifetimeBudget(meta_ad_set) && (
                <tr>
                  <th>Lifetime Budget</th>
                  <td>
                    <EditableField
                      initialValues={{
                        daily_budget: fromCentsToDollars(
                          meta_ad_set.lifetime_budget,
                        ),
                      }}
                      display={formatAmount("", meta_ad_set.lifetime_budget)}
                      onSave={onLifetimeBudgetSave}
                    >
                      {(props: any) => <TextInput name={"lifetime_budget"} />}
                    </EditableField>
                  </td>
                </tr>
              )}
            </>
          )}
          {showTargeting && (
            <>
              {hasInterests(meta_ad_set) && (
                <tr>
                  <th>Interests</th>
                  <td>
                    <EditableField
                      initialValues={{
                        interests: meta_ad_set.targeting.interests,
                      }}
                      saveMessage={"Saved interests"}
                      display={meta_ad_set.targeting.interests
                        ?.map((c: MetaInterest) => `${c.name}`)
                        .join(", ")}
                      onSave={async (values: any) => {
                        const targeting = {
                          ...meta_ad_set.targeting,
                          interests: values.interests.map(
                            (v: MetaInterest) => ({
                              id: v.id,
                              name: v.name,
                            }),
                          ),
                        };
                        await updateMetaAdSet({
                          field: "targeting",
                          value: targeting,
                          meta_ad_set_id: meta_ad_set.id,
                          ad_platform_account_id: adPlatformAccountId,
                        }).unwrap();
                        refetchMetaAdSet();
                      }}
                    >
                      {(props: any) => (
                        <SelectMetaInterests
                          label={""}
                          value={props.values.interests}
                          adPlatformAccountId={adPlatformAccountId}
                          onChange={(values: MetaInterest[]) => {
                            props.setFieldValue("interests", values);
                          }}
                        />
                      )}
                    </EditableField>
                  </td>
                </tr>
              )}
              {hasCities(meta_ad_set) && (
                <>
                  <tr>
                    <th>Cities</th>
                    <td>
                      <EditableField
                        initialValues={{
                          cities: meta_ad_set.targeting.geo_locations.cities,
                        }}
                        saveMessage={"Saved cities"}
                        display={meta_ad_set.targeting.geo_locations.cities
                          ?.map((c: MetaInterest) => `${c.name}`)
                          .join(", ")}
                        onSave={async (values: any) => {
                          const targeting = {
                            ...meta_ad_set.targeting,
                            geo_locations: {
                              ...meta_ad_set.targeting.geo_locations,
                              cities: values.cities.map((v: MetaCity) => ({
                                key: v.key,
                              })),
                            },
                          };
                          await updateMetaAdSet({
                            field: "targeting",
                            value: targeting,
                            meta_ad_set_id: meta_ad_set.id,
                            ad_platform_account_id: adPlatformAccountId,
                          }).unwrap();
                          refetchMetaAdSet();
                        }}
                      >
                        {(props: any) => (
                          <SelectMetaCities
                            label={""}
                            value={props.values.cities}
                            adPlatformAccountId={adPlatformAccountId}
                            onChange={(values: MetaInterest[]) => {
                              props.setFieldValue("cities", values);
                            }}
                          />
                        )}
                      </EditableField>
                    </td>
                  </tr>
                  <tr>
                    <th>Radius (miles)</th>
                    <td>
                      <EditableField
                        initialValues={{
                          cities:
                            meta_ad_set.targeting.geo_locations.cities[0]
                              .radius,
                        }}
                        saveMessage={"Saved radius"}
                        display={
                          meta_ad_set.targeting.geo_locations.cities[0].radius
                        }
                        onSave={async (values: any) => {
                          const targeting = {
                            ...meta_ad_set.targeting,
                            geo_locations: {
                              ...meta_ad_set.targeting.geo_locations,
                              cities:
                                meta_ad_set.targeting.geo_locations.cities.map(
                                  (v: MetaCity) => ({
                                    key: v.key,
                                    radius: values.radius,
                                  }),
                                ),
                            },
                          };
                          await updateMetaAdSet({
                            field: "targeting",
                            value: targeting,
                            meta_ad_set_id: meta_ad_set.id,
                            ad_platform_account_id: adPlatformAccountId,
                          }).unwrap();
                          refetchMetaAdSet();
                        }}
                      >
                        {(props: any) => (
                          <TextInput
                            label={""}
                            name={"radius"}
                            defaultValue={
                              meta_ad_set.targeting.geo_locations.cities[0]
                                .radius
                            }
                            adPlatformAccountId={adPlatformAccountId}
                          />
                        )}
                      </EditableField>
                    </td>
                  </tr>
                </>
              )}
              {hasCountries(meta_ad_set) && (
                <tr>
                  <th>Cities</th>
                  <td>
                    {meta_ad_set.targeting.geo_locations?.countries?.map(
                      (c: any) => `${c}`,
                    )}
                  </td>
                </tr>
              )}
              <tr>
                <th>Platforms</th>
                <td>{meta_ad_set.targeting.publisher_platforms.join(", ")}</td>
              </tr>
              <tr>
                <td>Custom Audiences</td>
                <td>
                  <EditableField
                    initialValues={{
                      custom_audience_ids:
                        meta_ad_set.targeting?.custom_audiences?.map(
                          (c: any) => c.id,
                        ),
                    }}
                    display={meta_ad_set.targeting.custom_audiences
                      ?.map((c: any) => `${c.name}`)
                      .join(", ")}
                    onSave={async (values: any) => {
                      const targeting = {
                        ...meta_ad_set.targeting,
                        custom_audiences: [{ id: values.custom_audience_ids }],
                      };
                      await updateMetaAdSet({
                        field: "targeting",
                        value: targeting,
                        meta_ad_set_id: meta_ad_set.id,
                        ad_platform_account_id: adPlatformAccountId,
                      }).unwrap();
                      refetchMetaAdSet();
                    }}
                  >
                    {(props: any) => (
                      <MetaCustomAudienceWrapper
                        adPlatformCampaignId={
                          adPlatformCampaignId as unknown as string
                        }
                      />
                    )}
                  </EditableField>
                </td>
              </tr>
            </>
          )}
        </tbody>
      </table>
    </div>
  );
}
