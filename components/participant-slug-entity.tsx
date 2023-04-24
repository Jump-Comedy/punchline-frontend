import {isParticipantUser} from "../guards/isParticipantUser";
import Tip from "./tip";
import {isParticipant} from "../guards/isParticipant";
import {ParticipantInfo} from "./participant-info";
import * as React from "react";
import {Participant, ParticipantUser, Product} from "../models/models";
import {ParticipantSocial} from "./participant-social";
import { RecentTips } from "./recent-tips";
import {EventList} from "./event-list";

type ParticipantSlugEntityProps = {
    participant: Participant | ParticipantUser
    products: Product[]
}

export default function ParticipantSlugEntity({participant, products}: ParticipantSlugEntityProps) {
    return <><h1 className="text-5xl font-bold">{participant.name}</h1>
    <ParticipantSocial participant={participant}/>
    <div className={"flex flex-wrap sm:flex-row-reverse gap-4"}>
        {isParticipantUser(participant) && <div className={"grow"}>
            <div className={"border-gray-500 border border-solid p-4"}><Tip participantUser={participant} /></div>
            <div><RecentTips participantUser={participant} /></div>
        </div>}
        {isParticipant(participant) && <div className={"grow"}><ParticipantInfo participant={participant} /></div>}
    </div>
        {products && products.length !== 0 && <div className="mt-10 mb-10">{participant.name} is performing at the below shows.</div>}
        <div className={"mt-8"}>
            <EventList id={"comic-event-list"} name={`${participant.name} Event List`} products={products}/>
        </div>
    </>
}