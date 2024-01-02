import * as React from "react";
import {Participant} from "../models/models";
import Profile from "./linktree/profile";

type ParticipantSlugEntityProps = {
    participant: Participant
}

export default function ParticipantSlugEntity({participant}: ParticipantSlugEntityProps) {

    return <Profile participant={participant} participantContentBlocks={participant.contentBlocks}/>
}
