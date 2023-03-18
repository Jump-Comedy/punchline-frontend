import {isParticipantUser} from "../guards/isParticipantUser";
import Tip from "./tip";
import {isParticipant} from "../guards/isParticipant";
import {ParticipantInfo} from "./participant-info";
import * as React from "react";
import {Participant, ParticipantUser, Product} from "../models/models";
import {ParticipantSocial} from "./participant-social";

type ParticipantSlugEntityProps = {
    participant: Participant | ParticipantUser
    products: Product[]
}

export default function ParticipantSlugEntity({participant, products}: ParticipantSlugEntityProps) {
    return <><h1 className="text-5xl font-bold">{participant.name}</h1>
    <ParticipantSocial participant={participant}/>
    <div className={"flex flex-wrap gap-4 sm:flex-row-reverse items-center justify-center"}>
        {isParticipantUser(participant) && <div className={"grow border-gray-500 border border-solid p-4"}><Tip participantUser={participant} /></div>}
        {isParticipant(participant) && <div className={"grow"}><ParticipantInfo participant={participant} /></div>}
    </div>
        {products && products.length !== 0 && <div className="mt-10 mb-10">{participant.name} is performing at the below shows.</div>}
    </>
}