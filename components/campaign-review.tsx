import {Campaign} from "../models/models";
import CampaignInfo from "./campaign-info";
import AutoResizableIframe from "./auto-resizable-iframe";
import * as React from "react";

export default function CampaignReview({campaign}: {campaign: Campaign}) {
    return <div className={"flex gap-x-2 mt-4"}>
        <div className={"w-1/3"}><CampaignInfo campaign={campaign}/></div>
        <div className={"w-2/3"}>
            <AutoResizableIframe srcDoc={campaign.body}/>
        </div></div>
}