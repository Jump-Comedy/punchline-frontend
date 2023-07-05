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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 max-w-full">
        {participants.filter(p => !p.name.toLowerCase().includes("zarar")).filter(p => !!p.picture).map( (p) => (
            <div key={p.id}
               className="flex flex-col items-center bg-white border border-gray-200 rounded-lg shadow md:flex-row md:max-w-xl dark:border-gray-100 dark:bg-gray-200">
                <Image className="object-cover w-full rounded-t-lg h-fit md:h-auto md:w-48 md:rounded-none md:rounded-l-lg"
                     src={p.picture} width={500} height={500} alt=""/>
                    <div className="flex flex-col justify-between p-4 leading-normal items-start items-start">
                        <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900">{p.name}</h5>
                        <p className="mb-3 font-normal text-gray-700">{p.profile}</p>
                        <ParticipantSocial participant={p}/>
                    </div>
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