import {Campaign, SubscriberFilter} from "../models/models";
import * as React from "react";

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
export default function CampaignInfo({campaign}: {campaign: Campaign}) {
    return <div className={"grid grid-cols-2 gap-4 text-left max-w-md bg-gray-50 p-6 m-auto rounded-xl"}>
        <div className={"font-bold uppercase"}>Reply To Email</div>
        <div>{campaign.replyToEmail}</div>

        <div className={"font-bold uppercase"}>From Name</div>
        <div>{campaign.fromEmailName}</div>

        <div className={"font-bold uppercase"}>Subject</div>
        <div>{campaign.subject}</div>

        <div className={"font-bold uppercase"}>Recipients</div>
        <div>{campaign.mailingList.providerList.name}</div>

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