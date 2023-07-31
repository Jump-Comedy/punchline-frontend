import {Campaign} from "../models/models";
import * as React from "react";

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
    </div>
}