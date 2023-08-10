import {Campaign} from "../models/models";
import {FaCheckCircle} from "react-icons/fa";
import CampaignInfo from "./campaign-info";
import AutoResizableIframe from "./auto-resizable-iframe";
import * as React from "react";

export default function FinishedCampaign({campaign}: {campaign: Campaign}) {
    return <div className={"flex flex-col"}>
        <div className={"grow text-center flex"}>
            <div>
                <div className={"text-xl p-4 font-bold"}>Campaign Successfully Sent</div>
                <FaCheckCircle className={"text-green-600 h-full w-52 h-52 m-auto"}/>
            </div>
            <div><CampaignInfo campaign={campaign}/></div>
        </div>
        <div className={"grow"}>
            <AutoResizableIframe srcDoc={campaign.body}/>
        </div>
    </div>
}