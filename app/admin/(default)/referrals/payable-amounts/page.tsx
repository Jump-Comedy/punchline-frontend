"use client"
import {useReferralAmounts} from "../../../../../hooks/referral-amounts";
import {PageName} from "../../../../../components/page-name";

export default function Page() {
    const referrals = useReferralAmounts()
    return <>
        <PageName title={"Referrals"}/>
        {referrals?.map(r =>
            <div key={r.currency}>
                {r.amount}
                {r.currency}
            </div>
        )}

    </>
}