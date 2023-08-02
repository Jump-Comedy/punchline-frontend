import {Participant} from "../models/models";
import Link from "next/link";
import {FaInstagram, FaTiktok, FaTwitter} from "react-icons/fa";
import React from "react";

type ParticipantSocialProps = {
    participant: Participant
}
export function ParticipantSocial({participant}: ParticipantSocialProps) {
    return <>{(participant.instagramProfile || participant.twitterProfile || participant.tiktokProfile) && <div className="flex flex-row pt-4 mb-6">{participant.instagramProfile && <div className={"pr-4 text-2xl"}><Link target="_blank" href={`https://instagram.com/${participant.instagramProfile}`}><FaInstagram/></Link></div>}
    {participant.twitterProfile && <div className={"pr-4 text-2xl"}><Link target="_blank" href={`https://twitter.com/${participant.twitterProfile}`}><FaTwitter/></Link></div>}
        {participant.tiktokProfile && <div className={"pr-4 text-2xl"}><Link target="_blank" href={`https://tiktok.com/@${participant.tiktokProfile}`}><FaTiktok/></Link></div>}</div>}</>
}