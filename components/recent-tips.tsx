import {ParticipantUser, Tip, User} from "../models/models";
import {SingleTip} from "./single-tip";
import Link from "next/link";

const showRecentTipCount = 5
export type RecentTipsProps = {
    participantUser: ParticipantUser
}
export function RecentTips({participantUser}: RecentTipsProps) {
    if (participantUser.user.tips.length === 0) {
        return <></>
    } else {
        return <div>
            <h3 className={"mt-10 mb-5 text-3xl"}>Recent Supporters</h3>
            {participantUser.user.tips.slice(0, showRecentTipCount).map((t, i) => <SingleTip key={i} tip={t}/>)}
        </div>
    }
}