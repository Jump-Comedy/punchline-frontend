import {get} from "../../../utils/fetch";
import {PageName} from "../../../components/page-name";
import {Participant} from "../../../models/models";
import {ParticipantSocial} from "../../../components/participant-social";
import Image from "next/image";
import {Metadata} from "next";

export default async function Page() {
    const participants = await getData()


    return <div>
        <PageName title={"Comics"}/>
        <ul role="list" className="divide-y divide-gray-100">
        {participants.filter(p => !p.name.toLowerCase().includes("zarar")).map( (p) => (
            <li key={p.id} className="flex justify-between gap-x-6 py-5">
                <div className="flex gap-x-4">
                    <Image height={200} width={200} className="h-24 w-24 flex-none rounded-full bg-gray-50"
                         src={p.picture ? p.picture : "https://external-preview.redd.it/fBai3DKZrSGf3YRd89f9pUHJua_lyGNS3LF0I-joA8Y.jpg?auto=webp&s=a2792118a8b080350240abc745d3ca6e53f18ca1"}
                         alt=""/>
                        <div className="min-w-0 flex-auto">
                            <p className="text-sm font-semibold leading-6 text-gray-900">{p.name}</p>
                            <p className="mt-1 text-xs leading-5 text-gray-500 max-w-lg">{p.profile}</p>
                        </div>
                </div>
                <div className="">
                    <ParticipantSocial participant={p}/>
                </div>
            </li>
        ))}
        </ul>
    </div>
}

async function getData(): Promise<Participant[]> {
    return await get('/public/participant')
}

export const metadata: Metadata = {
    title: 'Comics | My Comedy Tickets',
    description: 'Comics with shows on MyComedyTickets.com'
};