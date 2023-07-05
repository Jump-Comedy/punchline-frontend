import {get} from "../../../utils/fetch";
import {PageName} from "../../../components/page-name";
import {Participant} from "../../../models/models";
import {ParticipantSocial} from "../../../components/participant-social";
import Image from "next/image";
import {Metadata} from "next";

export default async function Page() {
    const participants = await getData()


    return <div>
        <PageName title={"Comedians"}/>
        <div className="flex gap-4 flex-wrap divide-y divide-gray-100">
        {participants.filter(p => !p.name.toLowerCase().includes("zarar")).filter(p => !!p.picture).map( (p) => (
                <div key={p.id} className="flex flex-col gap-4 items-center bg-gray-100 rounded-xl">
                    <Image height={500} width={500} className="rounded-xl h-96 w-96 flex-none bg-gray-50"
                         src={p.picture ? p.picture : "https://external-preview.redd.it/fBai3DKZrSGf3YRd89f9pUHJua_lyGNS3LF0I-joA8Y.jpg?auto=webp&s=a2792118a8b080350240abc745d3ca6e53f18ca1"}
                         alt=""/>
                        <div className="min-w-0 flex-auto">
                            <p className="text-center text-xl font-semibold leading-6 text-gray-900">{p.name}</p>
                            <div className="m-auto"><ParticipantSocial participant={p}/></div>
                        </div>
                    <p className="mt-1 text-xs leading-5 p-6 text-gray-500 max-w-lg">{p.profile}</p>
                </div>
        ))}
        </div>
    </div>
}

async function getData(): Promise<Participant[]> {
    return await get('/public/participant')
}

export const metadata: Metadata = {
    title: 'Comedians | Jump Comedy',
    description: 'Comics with shows on JumpComedy.com'
};