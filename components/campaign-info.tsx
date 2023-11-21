import {Campaign, FilterStrategy, SendStrategy, SubscriberFilter} from "../models/models";
import * as React from "react";
import {formatDate, fromDateStoredToDate} from "../utils/date";

function atLeastOneFilterExists(filters: SubscriberFilter[]): boolean {
    if (!filters || filters.length === 0) return false
    if (filters.some(f => f.includeEmptyField)) return true
    return filters.some(f => filterOptionsExist(filters, f.name))
}

function filterOptionsExist(filters: SubscriberFilter[], name: string): boolean {
    if (!filters.some(f => f.name === name)) {
        return false
    } else {
        const filter = filters.find(f => f.name === name)
        if (filter) {
            return filter.options.some(o => o.value !== '')
        } else {
            return false
        }
    }
}

function isSendStrategy(strategy: SendStrategy, campaign: Campaign): boolean {
    return campaign && strategy.toString() === campaign.schedule.sendStrategy.toString()
}
export default function CampaignInfo({campaign}: {campaign: Campaign}) {
    function isSendOnceNow() {
        return !campaign.schedule || isSendStrategy(SendStrategy.SEND_ONCE_NOW, campaign)
    }
    function isSendOnceLater() {
        return isSendStrategy(SendStrategy.SEND_ONCE_LATER, campaign)
    }
    function isSendMultipleTimes() {
        return isSendStrategy(SendStrategy.SEND_MULTIPLE_TIMES, campaign)
    }
    return <div className={"flex flex-col gap-y-4"}>
        <div className={"text-lg font-bold"}>
            Details
        </div>
        {campaign.status === 'sent' && <div className="stats shadow">

            <div className="stat">
                <div className="stat-title">Sent To</div>
                <div className="stat-value">{campaign.sentToCount}</div>
                <div className="stat-desc">Emails this campaign was sent to</div>
            </div>

        </div>}
        {campaign.status !== 'sent' && <div className="stats shadow">

            <div className="stat">
                <div className="stat-title">Target Count</div>
                <div className="stat-value">{campaign.targetSubscriberCount}</div>
                <div className="stat-desc">Emails this campaign will be sent to</div>
            </div>

        </div>}
        <div className={"flex flex-col"}><div className={"text-gray-500 text-xs"}>Reply To Email</div>
            <div className={"text-lg font-semibold"}>{campaign.replyToEmail}</div></div>

        <div className={"flex flex-col"}><div className={"text-gray-500 text-xs"}>From Name</div>
            <div className={"text-lg font-semibold"}>{campaign.fromEmailName}</div></div>

        <div className={"flex flex-col"}><div className={"text-gray-500 text-xs"}>Subject</div>
            <div className={"text-lg font-semibold"}>{campaign.subject}</div></div>

        <div className={"flex flex-col"}><div className={"text-gray-500 text-xs"}>Schedule</div>
        <div>
            {isSendOnceNow() && <span className={"text-lg font-semibold"}>Send Now</span>}
            {isSendOnceLater() && <div>Send at <span  className={"text-lg font-semibold"}>{formatDate(fromDateStoredToDate(campaign.schedule.dates[0]).toString())}</span></div>}
            {isSendMultipleTimes() && <div>Send at
                {campaign.schedule.dates.map(d => <div key={d} className={"text-lg  font-semibold mr-2 "}>
                    {formatDate(fromDateStoredToDate(d).toString())}
                </div>)}
            </div>}
        </div></div>


            <div className={"flex flex-col"}>
                {campaign.filterStrategy === FilterStrategy.APPLY_FILTERS && <><div className={"text-gray-500 text-xs"}>Filters</div>
                    <div>
                        {atLeastOneFilterExists(campaign.subscriberFilters) &&
                            <div>
                            {campaign.subscriberFilters.map(s => <div key={s.label} className={"flex"}>
                                {
                                    (s.includeEmptyField || filterOptionsExist(campaign.subscriberFilters, s.name)) &&
                                    <div>
                                        {s.options.filter(o => o.selected).map(o => <span key={o.name} className={" text-lg font-semibold mr-2"}>{o.name}</span>)}
                                        {s.includeEmptyField &&  <span className={' text-lg font-semibold mr-2'}>Subs with no {s.name} field</span>}
                                    </div>
                                }
                            </div>)}
                            </div>}
                    </div></>}

                {campaign.filterStrategy === FilterStrategy.APPLY_INDEX && <><div className={"text-gray-500 text-xs"}>Subscriber Subset</div>
                    <div>
                        From Subscriber Number {campaign.sendToSubscriberStartPosition} to {campaign.sendToSubscriberEndPosition}
                    </div></>}
                </div>

    </div>
}