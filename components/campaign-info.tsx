import {
  Campaign,
  FilterStrategy,
  SendStrategy,
  SubscriberFilter,
} from "../models/models";
import * as React from "react";
import { fromDateStoredToDate } from "../utils/date";
import LabelAndValue from "@components/label-and-value";
import { formatDate } from "@jumpcomedy/utils";

function atLeastOneFilterExists(filters: SubscriberFilter[]): boolean {
  if (!filters || filters.length === 0) return false;
  if (filters.some((f) => f.includeEmptyField)) return true;
  return filters.some((f) => filterOptionsExist(filters, f.name));
}

function filterOptionsExist(
  filters: SubscriberFilter[],
  name: string,
): boolean {
  if (!filters.some((f) => f.name === name)) {
    return false;
  } else {
    const filter = filters.find((f) => f.name === name);
    if (filter) {
      return filter.options.some((o) => o.value !== "");
    } else {
      return false;
    }
  }
}

export default function CampaignInfo({ campaign }: { campaign: Campaign }) {
  return (
    <div className={"flex flex-col gap-y-4"}>
      {campaign.status === "sent" && (
        <div className="stats shadow w-40">
          <div className="stat">
            <div className="stat-title">Sent To</div>
            <div className="stat-value">{campaign.sentToCount}</div>
          </div>
        </div>
      )}
      {campaign.status !== "sent" && (
        <div className="stats shadow">
          <div className="stat">
            <div className="stat-title">Target Count</div>
            <div className="stat-value">{campaign.targetSubscriberCount}</div>
            <div className="stat-desc">
              Emails this campaign will be sent to
            </div>
          </div>
        </div>
      )}

      <LabelAndValue label={"Reply To Email"}>
        {campaign.replyToEmail}
      </LabelAndValue>
      <LabelAndValue label={"From Name"}>
        {campaign.fromEmailName}
      </LabelAndValue>
      <LabelAndValue label={"Subject"}>{campaign.subject}</LabelAndValue>
      <LabelAndValue label={"Schedule"}>
        <div>
          {campaign.sendStrategy === SendStrategy.SEND_NOW && (
            <span className={"text-lg font-semibold"}>Send Now</span>
          )}
          {campaign.sendStrategy === SendStrategy.SEND_LATER &&
            campaign.schedule.dates && (
              <div>
                Send at
                {campaign.schedule.dates.map((d) => (
                  <div key={d} className={"text-lg  font-semibold mr-2 "}>
                    {formatDate(fromDateStoredToDate(d).toString())}
                  </div>
                ))}
              </div>
            )}
          {campaign.sendStrategy === SendStrategy.SEND_LATER &&
            campaign.schedule.payloads && (
              <div>
                Send at
                {campaign.schedule.payloads.map((p, i) => (
                  <div key={i} className={"text-lg  font-semibold mr-2 "}>
                    {formatDate(p.date)} / {p.overrides.subject}
                  </div>
                ))}
              </div>
            )}
        </div>
      </LabelAndValue>

      <div className={"flex flex-col"}>
        {campaign.filterStrategy === FilterStrategy.APPLY_FILTERS && (
          <>
            <div className={"text-gray-500 text-xs"}>Filters</div>
            <div>
              {atLeastOneFilterExists(campaign.subscriberFilters) && (
                <div>
                  {campaign.subscriberFilters.map((s) => (
                    <div key={s.label} className={"flex"}>
                      {(s.includeEmptyField ||
                        filterOptionsExist(
                          campaign.subscriberFilters,
                          s.name,
                        )) && (
                        <div>
                          {s.options
                            .filter((o) => o.selected)
                            .map((o) => (
                              <span
                                key={o.name}
                                className={" text-lg font-semibold mr-2"}
                              >
                                {o.name}
                              </span>
                            ))}
                          {s.includeEmptyField && (
                            <span className={" text-lg font-semibold mr-2"}>
                              Subs with no {s.name} field
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {campaign.filterStrategy === FilterStrategy.APPLY_INDEX && (
          <>
            <div className={"text-gray-500 text-xs"}>Subscriber Subset</div>
            <div>
              From Subscriber Number {campaign.sendToSubscriberStartPosition} to{" "}
              {campaign.sendToSubscriberEndPosition}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
