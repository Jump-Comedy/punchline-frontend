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
    return <div className={"flex mx-auto max-w-xl flex-col gap-y-4 items-center py-4"}>
        <div className={"flex gap-x-4 bg-gray-200 w-full p-4"}>
            <div className={"flex gap-6 items-center  place-content-center w-full"}>
                <div>
                    <Avatar participant={participant}/>
                </div>
                <div className={"flex flex-col gap-y-4 items-center"}>
                    <Name participant={participant}/>
                    <Highlights participantContentBlocks={participantContentBlocks}/>
                </div>
            </div>
        </div>

        <Tip participant={participant}/>
        <LinkList participantContentBlocks={participantContentBlocks} participant={participant}/>
    </div>
}
