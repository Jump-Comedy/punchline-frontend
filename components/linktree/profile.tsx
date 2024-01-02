import Avatar from "./avatar";
import Highlights from "./highlights";
import Name from "./name";
import Tip from "../tip";
import LinkList from "./link-list";
import React from "react";
import {Participant, ParticipantContentBlock} from "../../models/models";

export default function Profile({participant, participantContentBlocks}: {
    participant: Participant,
    participantContentBlocks: ParticipantContentBlock[]
}) {
    return <div className={"flex mx-auto max-w-xl flex-col gap-y-4 items-center p-4"}>
        <div className={"flex gap-x-4 items-center bg-gray-200 w-full place-content-center p-2"}>
            <Avatar participant={participant}/>
            <Highlights participantContentBlocks={participantContentBlocks}/>
        </div>
        <Name participant={participant}/>
        <Tip participant={participant}/>
        <LinkList participantContentBlocks={participantContentBlocks} participant={participant}/>
    </div>
}
