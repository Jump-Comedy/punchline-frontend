import {isParticipantUser} from "../guards/isParticipantUser";
import Tip from "./tip";
import {isParticipant} from "../guards/isParticipant";
import {ParticipantInfo} from "./participant-info";
import * as React from "react";
import {Participant, ParticipantUser, ProductsByRegion} from "../models/models";
import {ParticipantSocial} from "./participant-social";
import {RecentTips} from "./recent-tips";
import {EventListWithTabs} from "./event-list-with-tabs";
import {PageNameNew} from "./page-name-new";

type ParticipantSlugEntityProps = {
    participant: Participant | ParticipantUser
    productsByRegion: ProductsByRegion[]
}

export default function ParticipantSlugEntity({participant, productsByRegion}: ParticipantSlugEntityProps) {
    return <><PageNameNew title={participant.name}/>
    <ParticipantSocial participant={participant} largeIcons={true}/>
    <div className={"grid grid-cols-1 sm:grid-cols-2 gap-6 mb-4"}>
        <div>
            <div className={"border-gray-500 border border-solid p-4"}><Tip participant={participant} /></div>
            {isParticipantUser(participant) && <><RecentTips participantUser={participant} /></>}
        </div>
        {isParticipant(participant) && <div className={"grow"}><ParticipantInfo participant={participant} /></div>}
    </div>
        <h3 className="text-3xl font-bold">{participant.name}&apos;s Shows</h3>
        <div className={"mt-6"}>
            <EventListWithTabs id={"comic-event-list"} name={`${participant.name} Event List`} productsByRegion={productsByRegion}/>
        </div>
    </>
}
