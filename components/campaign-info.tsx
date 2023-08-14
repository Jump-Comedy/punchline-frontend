import {Campaign, SendStrategy, SubscriberFilter} from "../models/models";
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
    return <div className={"grid grid-cols-2 gap-4 text-left max-w-md bg-gray-50 p-6 m-auto rounded-xl"}>
        <div className={"font-bold uppercase"}>Reply To Email</div>
        <div>{campaign.replyToEmail}</div>

        <div className={"font-bold uppercase"}>From Name</div>
        <div>{campaign.fromEmailName}</div>

        <div className={"font-bold uppercase"}>Subject</div>
        <div>{campaign.subject}</div>

        <div className={"font-bold uppercase"}>Schedule</div>
        <div>
            {isSendOnceNow() && "Send Now"}
            {isSendOnceLater() && <div>Send at <span className={"badge"}>{formatDate(fromDateStoredToDate(campaign.schedule.dates[0]).toString())}</span></div>}
            {isSendMultipleTimes() && <div>Send at
                {campaign.schedule.dates.map(d => <div key={d} className={"badge mx-1"}>
                    {formatDate(fromDateStoredToDate(d).toString())}
                </div>)}
            </div>}
        </div>


        <div className={"font-bold uppercase"}>Filters</div>
        <div>
            {atLeastOneFilterExists(campaign.subscriberFilters) ?
                <div>
                {campaign.subscriberFilters.map(s => <div key={s.label} className={"flex"}>
                    {
                        (s.includeEmptyField || filterOptionsExist(campaign.subscriberFilters, s.name)) &&
                        <div>
                            {s.options.filter(o => o.value !== '').map(o => <div key={o.name} className={"badge badge-primary m-1"}>{o.name}</div>)}
                            {s.includeEmptyField &&  <div className={'badge badge-primary m-1'}>Subs with no {s.name} field</div>}
                        </div>
                    }
                </div>)}
                </div> : <div className={"badge badge-primary"}>Send to Everyone</div>}
        </div></div>
}