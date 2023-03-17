import {Participant} from "../models/models";
import {ParticipantSocial} from "./participant-social";

type ParticipantProps = {
    participant: Participant
}

export function ParticipantInfo({participant}: ParticipantProps) {
    return <div className={"flex flex-wrap flex-col"}>
        <div>
            {participant.profile && <p className="py-6">{participant.profile}</p>}
        </div>
        <div className="avatar">
            <div className="w-full rounded">
                <img alt={participant.name} src={participant.picture} className="max-w-xl rounded-lg shadow-2xl"/>
            </div>
        </div>

    </div>
}