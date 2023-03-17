import {Participant} from "../models/models";
import Link from "next/link";
import {FaInstagram, FaTiktok, FaTwitter} from "react-icons/fa";
import React from "react";

type ParticipantSocialProps = {
    participant: Participant
}
export function ParticipantSocial({participant}: ParticipantSocialProps) {
    return <div className="flex flex-row pt-4 mb-6">{participant.instagramProfile && <div className={"pr-4 text-2xl"}><Link target="_blank" href={participant.instagramProfile}><FaInstagram/></Link></div>}
    {participant.twitterProfile && <div className={"pr-4 text-2xl"}><Link target="_blank" href={participant.twitterProfile}><FaTwitter/></Link></div>}
        {participant.tiktokProfile && <div className={"pr-4 text-2xl"}><Link target="_blank" href={participant.tiktokProfile}><FaTiktok/></Link></div>}</div>
}