import {Participant, VariantParticipant} from "../models/models";
import Image from "next/image";
import React from "react";
import {FaInstagram, FaTiktok, FaTwitter} from "react-icons/fa";
import Link from "next/link";

type ParticipantsProps = {
    variantParticipants: VariantParticipant[] | undefined
}
export function Participants({variantParticipants}: ParticipantsProps) {
    return <>{variantParticipants && variantParticipants.map( ({participant: p}) => (
        <div key={p.id} className="p-2 w-full">
            <div className="h-full flex items-center border-gray-200 border p-4 rounded-lg">
                <Link href={`/${p.slug}`}><Image alt="team" height={24} width={24}
                       className="w-24 h-24 bg-gray-100 object-cover object-center flex-shrink-0 rounded-full mr-4"
                       src={p.picture ? p.picture : "https://external-preview.redd.it/fBai3DKZrSGf3YRd89f9pUHJua_lyGNS3LF0I-joA8Y.jpg?auto=webp&s=a2792118a8b080350240abc745d3ca6e53f18ca1"}
                /></Link>
                <div className="flex-grow">
                    <Link href={`/${p.slug}`}><h2 className="text-gray-900 title-font font-medium">{p.name}</h2></Link>
                    <p className="text-gray-500">{p.profile}</p>
                    <div className="flex flex-row pt-4">
                        {p.instagramProfile && <div className={"pr-4 text-2xl"}><Link target="_blank" href={p.instagramProfile}><FaInstagram/></Link></div>}
                        {p.twitterProfile && <div className={"pr-4 text-2xl"}><Link target="_blank" href={p.twitterProfile}><FaTwitter/></Link></div>}
                        {p.tiktokProfile && <div className={"pr-4 text-2xl"}><Link target="_blank" href={p.tiktokProfile}><FaTiktok/></Link></div>}
                    </div>
                </div>
            </div>
        </div>))}</>
}