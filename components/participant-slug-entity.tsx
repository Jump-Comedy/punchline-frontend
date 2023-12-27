import Tip from "./tip";
import * as React from "react";
import {Participant, ParticipantUser, ProductsByRegion} from "../models/models";
import {ParticipantSocial} from "./participant-social";
import Image from "next/image"
import MiniEventList from "./mini-show-list";

type ParticipantSlugEntityProps = {
    participant: Participant | ParticipantUser
    productsByRegion: ProductsByRegion[]
}

export default function ParticipantSlugEntity({participant, productsByRegion}: ParticipantSlugEntityProps) {



    return <div className={"flex justify-center"}>
            <div className={"flex flex-col gap-y-4"}>
                <div className="avatar flex justify-center">
                    <div className="w-24 rounded-full">
                        {participant.picture && <Image alt={participant.name} src={participant.picture} height={100} width={100} />}
                    </div>
                </div>
                <div className={"flex justify-center"}>
                    <div className={"font-bold text-3xl"}>{participant.name}</div>
                </div>
                <div className={"flex justify-center"}>
                    <div className={"flex flex-col rounded bg-gray-200 p-3 gap-y-2 max-w-2xl w-full"}>
                        <div className={"flex justify-center"}>Follow</div>
                        <div className={"flex justify-center"}><ParticipantSocial hideCta={true} largeIcons={true} participant={participant}/></div>
                    </div>
                </div>
                <div className={"flex justify-center bg-gray-200 rounded p-3"}>
                    <Tip participant={participant} />
                </div>
                <div className={"flex"}>
                    {/* @ts-expect-error Async Server Component */}
                    <MiniEventList slug={participant.slug}/>
                </div>
            </div>
    </div>
}
