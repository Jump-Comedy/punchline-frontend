import {Participant} from "../../models/models";
import Image from "next/image";
import * as React from "react";

export default function Bio({participant}: {participant: Participant}) {
    return <><div className="avatar flex justify-center">
        <div className="w-24 rounded-full">
            {participant.picture && <Image alt={participant.name} src={participant.picture} height={100} width={100} />}
        </div>
    </div>
    <div className={"flex justify-center"}>
        <div className={"font-bold text-3xl"}>{participant.name}</div>
    </div></>
}
