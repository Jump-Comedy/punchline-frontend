import {Participant} from "../models/models";
import {ParticipantSocial} from "./participant-social";
import Image from "next/image";

type ParticipantProps = {
    participant: Participant
}
export function ParticipantInfo({participant}: ParticipantProps) {
    return <div className="hero bg-base-200">
            <div className="hero-content flex-col lg:flex-row">
                <Image alt={participant.name} src={participant.picture} className="max-w-full rounded-lg shadow-2xl" />
                <div>
                    <h1 className="text-5xl font-bold">{participant.name}</h1>
                    <p className="py-6">{participant.profile}</p>
                    <ParticipantSocial participant={participant}/>
                </div>
            </div>
        </div>
}