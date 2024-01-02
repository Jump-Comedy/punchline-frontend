import * as React from "react";
import {Participant} from "../models/models";
import MiniEventList from "./mini-show-list";
import Bio from "./linktree/bio";
import LinkList from "./linktree/link-list";

type ParticipantSlugEntityProps = {
    participant: Participant
}

export default function ParticipantSlugEntity({participant}: ParticipantSlugEntityProps) {

    return <div className={"flex justify-center"}>
            <div className={"flex flex-col gap-y-4 items-center"}>
                <Bio participant={participant}/>
                <LinkList participantContentBlocks={participant.contentBlocks} participant={participant}/>
                <div className={"flex"}>
                    {/* @ts-expect-error Async Server Component */}
                    <MiniEventList slug={participant.slug}/>
                </div>
            </div>
    </div>
}
