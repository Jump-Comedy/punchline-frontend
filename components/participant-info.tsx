import {Participant} from "../models/models";
import Image from "next/image";
type ParticipantProps = {
    participant: Participant
}

export function ParticipantInfo({participant}: ParticipantProps) {
    return <div className={"flex flex-wrap flex-col"}>
        <div className="avatar">
            <div className="rounded">
                <Image height={500} width={500} alt={participant.name} src={participant.picture} className="w-full max-w-xl xs:w-full rounded-lg shadow-2xl"/>
            </div>
        </div>

        <div>
            {participant.profile && <p className="py-6">{participant.profile}</p>}
        </div>
    </div>
}