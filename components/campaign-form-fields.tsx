"use client";
import "react-datepicker/dist/react-datepicker.css";
import { FormikProps } from "formik";
import { TextInput } from "./forms/text-input";
import * as React from "react";
import { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import {
  CampaignSchedule,
  CampaignStatus,
  EventListFilterTypes,
  FilterStrategy,
  Label,
  ProductVariant,
  SendStrategy,
  SubscriberFilter,
  SubscriberFilterOption,
} from "@models/models";
import { CheckboxInput } from "./forms/checkbox-input";
import { useSelector } from "react-redux";
import { selectAccount } from "@store/account-slice";
import { RadioInput } from "./forms/radio-input";
import DatePicker from "react-datepicker";
import dayjs from "dayjs";
import { FaPlusCircle, FaTimes } from "react-icons/fa";
import Select, { MultiValue } from "react-select";
import _ from "lodash";
import useProductsToManage from "../hooks/products-to-manage";
import { getVariantShowtimeOnly } from "./variant-info";
import useCampaigns from "../hooks/campaigns";
import useLabels from "@hooks/labels";

export type CampaignValues = {
  id?: string;
  name?: string;
  body?: string;
  replyToEmail?: string;
  fromEmailName?: string;
  subject?: string;
  accountId?: string;
  status?: string;
  editorContent?: string;
  subscriberFilters: SubscriberFilter[];
  productId?: string;
  schedule: CampaignSchedule;
  filterStrategy: string;
  sendStrategy: string;
  sendToSubscriberStartPosition?: number;
  sendToSubscriberEndPosition?: number;
  subscriberCount?: number; // mailing list's total count
  targetSubscriberCount?: number; // count after filters are applied
  excludedAudiences?: {
    id: string;
    title: string;
  }[];
  included_variants?: ProductVariant[];
  excludedOpenedCampaigns?: {
    id: string;
    title: string;
  }[];
  included_labels?: Label[];
  excluded_labels?: Label[];
};

type CampaignFormFieldsProps = {
  initialValues: CampaignValues;
  formProps: FormikProps<CampaignValues>;
};

export default function CampaignFormFields({
  initialValues,
  formProps,
}: CampaignFormFieldsProps) {
  const account = useSelector(selectAccount);
  const { labels } = useLabels();
  const [subscriberFilters, setSubscriberFilters] = useState<
    SubscriberFilter[]
  >(initialValues.subscriberFilters);
  const { campaigns: sentCampaigns } = useCampaigns(CampaignStatus.SENT);
  const allProducts = useProductsToManage(EventListFilterTypes.SHOW_ALL);
  function isStrategy(strategy: SendStrategy): boolean {
    return strategy.toString() === formProps.values.sendStrategy?.toString();
  }

  useEffect(() => {
    formProps.values.subscriberFilters = subscriberFilters;
  }, [subscriberFilters]);
  if (!account || !allProducts || !sentCampaigns || !labels)
    return <div>Loading...</div>;
  return (
    <>
      <ToastContainer />
      <div className={"flex gap-4"}>
        <div className={"mt-4 max-w-3xl w-full"}>
          <div className={"flex flex-col gap-y-4"}>
            <div className={"flex flex-col gap-y-4"}>
              <div
                className={"block text-sm font-medium leading-6 text-gray-900"}
              >
                Select Audience
              </div>

              <div className={"flex tabs tabs-lifted"} role="tablist">
                <div
                  role={"tab"}
                  className={`tab ${formProps.values.filterStrategy === "send-to-all" ? "tab-active" : ""}`}
                >
                  <RadioInput
                    name={"filterStrategy"}
                    value={"send-to-all"}
                    checked={formProps.values.filterStrategy === "send-to-all"}
                    label={"Send to All"}
                  />
                </div>
                <div
                  role={"tab"}
                  className={`tab ${formProps.values.filterStrategy === "apply-filters" ? "tab-active" : ""}`}
                >
                  <RadioInput
                    name={"filterStrategy"}
                    value={"apply-filters"}
                    checked={
                      formProps.values.filterStrategy === "apply-filters"
                    }
                    label={"Apply Filters"}
                  />
                </div>
                <div
                  role={"tab"}
                  className={`tab ${formProps.values.filterStrategy === "apply-index" ? "tab-active" : ""}`}
                >
                  <RadioInput
                    name={"filterStrategy"}
                    value={"apply-index"}
                    checked={formProps.values.filterStrategy === "apply-index"}
                    label={"Subscriber Index"}
                  />
                </div>
              </div>

              <div className={"flex gap-y-4 flex-col"}>
                {formProps.values.filterStrategy ===
                  FilterStrategy.APPLY_FILTERS && (
                  <div className={"font-semibold"}>
                    How do filters work? The campaign is sent to all subscribers
                    that match <strong>every</strong> criteria in
                    <span className={"rounded bg-green-200 p-1"}>green</span>.
                    From those subscribers, <strong>any</strong> matching the{" "}
                    <span className={"rounded bg-red-200 p-1"}>red</span>{" "}
                    criteria are excluded.
                  </div>
                )}

                {formProps.values.filterStrategy ===
                  FilterStrategy.APPLY_FILTERS && (
                  <div className={"flex flex-col bg-green-200 rounded p-2"}>
                    <div className={"label font-bold"}>
                      Filter by which labels a subscriber has been tagged with{" "}
                    </div>
                    <Select
                      isMulti
                      defaultValue={initialValues.included_labels}
                      getOptionLabel={(v: Label) => v.name}
                      getOptionValue={(v: Label) => v.id as unknown as string}
                      onChange={(labels: MultiValue<Label>) => {
                        formProps.setFieldValue("included_labels", labels);
                      }}
                      options={labels}
                    />
                  </div>
                )}

                {formProps.values.filterStrategy ===
                  FilterStrategy.APPLY_FILTERS && (
                  <div className={"flex flex-col bg-green-200 rounded p-2"}>
                    <div className={"label font-bold"}>
                      Include subscribers who purchased tickets to the following
                      shows
                    </div>

                    <Select
                      isMulti
                      defaultValue={initialValues.included_variants?.map(
                        (v) => ({
                          id: v.id,
                          title: `${v.product.title} - ${getVariantShowtimeOnly(v)}`,
                        }),
                      )}
                      getOptionLabel={(v: { id: string; title: string }) =>
                        v.title
                      }
                      getOptionValue={(v: { id: string; title: string }) =>
                        v.id
                      }
                      onChange={(
                        variants: MultiValue<{ id: string; title: string }>,
                      ) => {
                        if (variants) {
                          formProps.setFieldValue(
                            "included_variants",
                            variants.map((v) => ({
                              id: v.id,
                            })),
                          );
                        }
                      }}
                      options={allProducts.flatMap((p) =>
                        p.variants.map((v) => ({
                          id: v.id,
                          title: `${p.title} - ${getVariantShowtimeOnly(v)}`,
                        })),
                      )}
                    />
                  </div>
                )}

                {formProps.values.filterStrategy ===
                  FilterStrategy.APPLY_FILTERS &&
                  subscriberFilters &&
                  subscriberFilters.map(
                    (subscriberFilter, subscriberFilterIndex) => (
                      <div key={`filter-${subscriberFilter.label}`}>
                        {subscriberFilter.name === "cities" && (
                          <>
                            <div
                              className={
                                "flex flex-col bg-green-200 rounded p-2"
                              }
                            >
                              <div className={"label font-bold"}>
                                Filter by which city they are from
                              </div>

                              <div>
                                <Select
                                  isMulti
                                  options={subscriberFilter.options}
                                  getOptionLabel={(o) => o.name}
                                  defaultValue={subscriberFilter.options.filter(
                                    (o) => o.selected,
                                  )}
                                  onChange={(
                                    values: MultiValue<SubscriberFilterOption>,
                                  ) => {
                                    setSubscriberFilters((filters) => {
                                      const newFilters =
                                        structuredClone(filters);
                                      const filter = newFilters.find(
                                        (f) => f.name === "cities",
                                      );
                                      if (filter) {
                                        const selected = values.map((v) => v);
                                        for (const o of filter.options) {
                                          o.selected =
                                            _.intersectionBy(
                                              selected,
                                              [o],
                                              (o) => o.value,
                                            ).length !== 0;
                                        }
                                      }
                                      return newFilters;
                                    });
                                  }}
                                />
                              </div>
                              {subscriberFilters
                                .find((sf) => sf.name === "cities")
                                ?.options.some((o) => o.selected) && (
                                <div>
                                  <CheckboxInput
                                    label={`Also send to subscribers with no location information`}
                                    onClick={(e: any) => {
                                      setSubscriberFilters((filters) => {
                                        const newFilters =
                                          structuredClone(filters);
                                        const filter = newFilters.find(
                                          (f) => f.name === "cities",
                                        );
                                        if (filter) {
                                          filter.includeEmptyField =
                                            e.target.checked;
                                        }
                                        return newFilters;
                                      });
                                    }}
                                    checked={subscriberFilter.includeEmptyField}
                                  />
                                </div>
                              )}
                            </div>
                          </>
                        )}

                        {subscriberFilter.name === "comics" && (
                          <>
                            <div
                              className={
                                "flex flex-col bg-green-200 rounded p-2"
                              }
                            >
                              <div className={"label font-bold"}>
                                Filter by which comic they saw
                              </div>
                              <div>
                                <Select
                                  isMulti
                                  options={subscriberFilter.options}
                                  getOptionLabel={(o) => o.name}
                                  defaultValue={subscriberFilter.options.filter(
                                    (o) => o.selected,
                                  )}
                                  onChange={(
                                    values: MultiValue<SubscriberFilterOption>,
                                  ) => {
                                    setSubscriberFilters((filters) => {
                                      const newFilters =
                                        structuredClone(filters);
                                      const filter = newFilters.find(
                                        (f) => f.name === "comics",
                                      );
                                      if (filter) {
                                        const selected = values.map((v) => v);
                                        for (const o of filter.options) {
                                          o.selected =
                                            _.intersectionBy(
                                              selected,
                                              [o],
                                              (o) => o.value,
                                            ).length !== 0;
                                        }
                                      }
                                      return newFilters;
                                    });
                                  }}
                                />
                              </div>
                            </div>
                          </>
                        )}

                        {subscriberFilter.name === "venues" && (
                          <>
                            <div
                              className={
                                "flex flex-col bg-green-200 rounded p-2"
                              }
                            >
                              <div className={"label font-bold"}>
                                Filter by which venue they saw a show at
                              </div>
                              <div>
                                <Select
                                  isMulti
                                  options={subscriberFilter.options}
                                  getOptionLabel={(o) => o.name}
                                  defaultValue={subscriberFilter.options.filter(
                                    (o) => o.selected,
                                  )}
                                  onChange={(
                                    values: MultiValue<SubscriberFilterOption>,
                                  ) => {
                                    setSubscriberFilters((filters) => {
                                      const newFilters =
                                        structuredClone(filters);
                                      const filter = newFilters.find(
                                        (f) => f.name === "venues",
                                      );
                                      if (filter) {
                                        const selected = values.map((v) => v);
                                        for (const o of filter.options) {
                                          o.selected =
                                            _.intersectionBy(
                                              selected,
                                              [o],
                                              (o) => o.value,
                                            ).length !== 0;
                                        }
                                      }
                                      return newFilters;
                                    });
                                  }}
                                />
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    ),
                  )}

                {formProps.values.filterStrategy ===
                  FilterStrategy.APPLY_FILTERS && (
                  <div className={"flex flex-col bg-red-200 rounded p-2"}>
                    <div className={"label font-bold"}>
                      Exclude subscribers tagged with the following labels{" "}
                    </div>
                    <Select
                      isMulti
                      defaultValue={initialValues.excluded_labels}
                      getOptionLabel={(v: Label) => v.name}
                      getOptionValue={(v: Label) => v.id as unknown as string}
                      onChange={(labels: MultiValue<Label>) => {
                        formProps.setFieldValue("excluded_labels", labels);
                      }}
                      options={labels}
                    />
                  </div>
                )}

                {formProps.values.filterStrategy ===
                  FilterStrategy.APPLY_FILTERS && (
                  <div className={"flex flex-col bg-red-200 rounded p-2"}>
                    <div className={"label font-bold"}>
                      Exclude subscribers who purchased tickets to the following
                      shows
                    </div>

                    <Select
                      isMulti
                      defaultValue={initialValues.excludedAudiences}
                      getOptionLabel={(v: { id: string; title: string }) =>
                        v.title
                      }
                      getOptionValue={(v: { id: string; title: string }) =>
                        v.id
                      }
                      onChange={(
                        variants: MultiValue<{ id: string; title: string }>,
                      ) => {
                        if (variants) {
                          formProps.setFieldValue(
                            "excludedAudiences",
                            variants.map((v) => ({
                              id: v.id,
                            })),
                          );
                        }
                      }}
                      options={allProducts.flatMap((p) =>
                        p.variants.map((v) => ({
                          id: v.id,
                          title: `${p.title} - ${getVariantShowtimeOnly(v)}`,
                        })),
                      )}
                    />
                  </div>
                )}

                {formProps.values.filterStrategy ===
                  FilterStrategy.APPLY_FILTERS && (
                  <div className={"flex flex-col bg-red-200 rounded p-2"}>
                    <div className={"label font-bold"}>
                      Exclude subscribers who opened the following campaigns
                    </div>

                    <Select
                      isMulti
                      defaultValue={initialValues.excludedOpenedCampaigns}
                      getOptionLabel={(v: { id: string; title: string }) =>
                        v.title
                      }
                      getOptionValue={(v: { id: string; title: string }) =>
                        v.id
                      }
                      onChange={(
                        campaigns: MultiValue<{ id: string; title: string }>,
                      ) => {
                        if (campaigns) {
                          formProps.setFieldValue(
                            "excludedOpenedCampaigns",
                            campaigns.map((c) => ({
                              id: c.id,
                            })),
                          );
                        }
                      }}
                      options={sentCampaigns.map((c) => ({
                        id: c.id,
                        title: `${c.name}`,
                      }))}
                    />
                  </div>
                )}
              </div>

              {formProps.values.filterStrategy ===
                FilterStrategy.APPLY_INDEX && (
                <div className={"flex gap-y-4 flex-col"}>
                  <div className={"text-gray-500 text-sm"}>
                    Subscriber Count: {formProps.values.subscriberCount}
                  </div>
                  <div className={"flex"}>
                    <TextInput
                      label={"Subscriber From"}
                      name={"sendToSubscriberStartPosition"}
                    />
                    <TextInput
                      label={"Subscriber To"}
                      name={"sendToSubscriberEndPosition"}
                    />
                  </div>
                </div>
              )}
            </div>
            <div className={"flex flex-col gap-y-4 w-96"}>
              <TextInput label={"Campaign Name"} name={"name"} />
              <TextInput
                disabled={
                  formProps.values.sendStrategy === SendStrategy.SEND_LATER &&
                  formProps.values.status === CampaignStatus.DRAFT
                }
                label={"Subject of Email Customer Sees"}
                name={"subject"}
              />
              <TextInput
                label={"Email that customer can reply to"}
                name={"replyToEmail"}
              />
              <TextInput
                label={"Name of Sender that shows up in Customer Inbox"}
                name={"fromEmailName"}
              />
            </div>

            {initialValues.status === CampaignStatus.DRAFT.toString() && (
              <div className={"flex flex-col"}>
                <RadioInput
                  name={"sendStrategy"}
                  value={SendStrategy.SEND_NOW}
                  label={"Send Once Now"}
                  checked={isStrategy(SendStrategy.SEND_NOW)}
                />
                <RadioInput
                  name={"sendStrategy"}
                  checked={isStrategy(SendStrategy.SEND_LATER)}
                  value={SendStrategy.SEND_LATER}
                  label={"Send Multiple Times"}
                  onClick={() => {
                    if (formProps.values.schedule?.payloads.length === 0) {
                      formProps.setFieldValue(`schedule.payloads`, [
                        {
                          date: new Date(),
                          overrides: {
                            subject: formProps.values.subject as string,
                          },
                        },
                      ]);
                    }
                  }}
                />
                {isStrategy(SendStrategy.SEND_LATER) && (
                  <div className={"flex flex-col gap-4"}>
                    {formProps.values.schedule.payloads.map((s, i) => (
                      <div key={i} className={"flex flex-col"}>
                        <div className={"flex grow gap-x-2 items-center"}>
                          <div className={"form-control"}>
                            <div className={"label"}>
                              <span className={"label-text"}>Date</span>
                            </div>
                            <DatePicker
                              showTimeSelect
                              autoComplete="off"
                              className={`input input-bordered`}
                              dateFormat={"MMM d, yyyy h:mm a"}
                              name={`schedule.payloads[${i}].date`}
                              selected={dayjs(
                                s?.date ? s.date : new Date(),
                              ).toDate()}
                              onChange={(date: any) => {
                                const payloads = structuredClone(
                                  formProps.values.schedule.payloads,
                                );
                                payloads[i].date = date;
                                formProps.setFieldValue(
                                  `schedule.payloads`,
                                  payloads,
                                );
                              }}
                            />
                          </div>
                          <div className={"w-full"}>
                            <TextInput
                              label={"Subject"}
                              name={`schedule.payloads[${i}].overrides.subject`}
                            />
                          </div>
                          <div className={"pt-6"}>
                            {formProps.values.schedule.payloads?.length > 1 && (
                              <button
                                type={"button"}
                                onClick={() => {
                                  const payloads = structuredClone(
                                    formProps.values.schedule.payloads,
                                  );
                                  payloads.splice(i, 1);
                                  formProps.setFieldValue(
                                    `schedule.payloads`,
                                    payloads,
                                  );
                                }}
                              >
                                <FaTimes />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}

                    <div className={"flex items-center place-content-center"}>
                      <button
                        className={"btn btn-accent btn-xs"}
                        type={"button"}
                        onClick={() => {
                          const payloads = structuredClone(
                            formProps.values.schedule.payloads,
                          );
                          payloads.push({
                            date: new Date(),
                            overrides: {
                              subject: formProps.values.subject as string,
                            },
                          });
                          formProps.setFieldValue(
                            `schedule.payloads`,
                            payloads,
                          );
                        }}
                      >
                        <FaPlusCircle /> Add More
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
            <div></div>
          </div>
        </div>
      </div>
    </>
  );
}
