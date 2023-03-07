import {Participant} from "../models/models";
import Image from "next/image";
import React from "react";

type ParticipantsProps = {
    participants: Participant[] | undefined
}
export function Participants({participants}: ParticipantsProps) {
    return <>{participants && participants.map(p => (
        <div key={p.id} className="p-2 w-full">
            <div className="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                <Image alt="team" height={24} width={24}
                       className="w-24 h-24 bg-gray-100 object-cover object-center flex-shrink-0 rounded-full mr-4"
                       src={p.picture ? p.picture : "https://external-preview.redd.it/fBai3DKZrSGf3YRd89f9pUHJua_lyGNS3LF0I-joA8Y.jpg?auto=webp&s=a2792118a8b080350240abc745d3ca6e53f18ca1"}
                />
                <div className="flex-grow">
                    <h2 className="text-gray-900 title-font font-medium">{p.name}</h2>
                    <p className="text-gray-500">{p.profile}</p>
                </div>
            </div>
        </div>))}</>
}