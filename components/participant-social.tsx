import {Participant} from "../models/models";
import Link from "next/link";
import {FaInstagram, FaLink, FaTiktok, FaTwitter} from "react-icons/fa";
import React from "react";

type ParticipantSocialProps = {
    participant: Participant
}
export function ParticipantSocial({participant}: ParticipantSocialProps) {
    return <>{(participant.instagramProfile || participant.twitterProfile || participant.tiktokProfile || participant.websiteUrl) &&
        <div className={"flex gap-x-3 mb-4 items-center"}>
            <div className={"font-bold text-3xl"}>
                Follow
            </div>

            <div className="flex flex-row">
            {participant.instagramProfile && <div className={"pr-4 text-3xl"}><Link target="_blank" href={`https://instagram.com/${participant.instagramProfile}`}><FaInstagram/></Link></div>}
            {participant.twitterProfile && <div className={"pr-4 text-3xl"}><Link target="_blank" href={`https://twitter.com/${participant.twitterProfile}`}><FaTwitter/></Link></div>}
            {participant.tiktokProfile && <div className={"pr-4 text-3xl"}><Link target="_blank" href={`https://tiktok.com/@${participant.tiktokProfile}`}><FaTiktok/></Link></div>}
            {participant.websiteUrl && <div className={"pr-4 text-3xl"}><Link target="_blank" href={`${participant.websiteUrl}`}><FaLink/></Link></div>}
        </div>
        </div>
    }
    </>
}
