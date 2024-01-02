import {Participant} from "../../models/models";
import Image from "next/image";
import * as React from "react";

export default function Bio({participant}: {participant: Participant}) {
    return <><div className="avatar flex justify-center">
        <div className="w-24 rounded-xl">
            {participant.picture && <Image alt={participant.name} src={participant.picture} height={200} width={200} />}
        </div>
    </div>
    <div className={"flex justify-center"}>
        <div className={"font-bold text-xl"}>{participant.name}</div>
    </div></>
}
