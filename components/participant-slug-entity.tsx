import {isParticipantUser} from "../guards/isParticipantUser";
import Tip from "./tip";
import {isParticipant} from "../guards/isParticipant";
import {ParticipantInfo} from "./participant-info";
import * as React from "react";
import {Participant, ParticipantUser, Product, ProductsByRegion} from "../models/models";
import {ParticipantSocial} from "./participant-social";
import { RecentTips } from "./recent-tips";
import {EventList} from "./event-list";

type ParticipantSlugEntityProps = {
    participant: Participant | ParticipantUser
    productsByRegion: ProductsByRegion[]
}

export default function ParticipantSlugEntity({participant, productsByRegion}: ParticipantSlugEntityProps) {
    return <><h1 className="text-5xl font-bold">{participant.name}</h1>
    <ParticipantSocial participant={participant}/>
    <div className={"flex flex-wrap sm:flex-row-reverse gap-4"}>
        <div className={"grow"}>
            <div className={"border-gray-500 border border-solid p-4"}><Tip participant={participant} /></div>
            {isParticipantUser(participant) && <div><RecentTips participantUser={participant} /></div>}
        </div>
        {isParticipant(participant) && <div className={"grow"}><ParticipantInfo participant={participant} /></div>}
    </div>
        {participant.name} is featured at the below shows.
        <div className={"mt-8"}>
            <EventList id={"comic-event-list"} name={`${participant.name} Event List`} productsByRegion={productsByRegion}/>
        </div>
    </>
}