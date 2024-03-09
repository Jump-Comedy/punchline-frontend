"use client"
import {VariantPaymentAmounts} from "../../../../../models/models";
import {useLazyGetProfitSharingVariantPaymentAmountsQuery} from "../../../../../store/apiSlice";
import {useAccount} from "../../../../../hooks/account";
import * as React from "react";
import {useEffect, useState} from "react";
import {ReferralTabs} from "../../../../../components/referral-tabs";
import {PageNameNew} from "../../../../../components/page-name-new";

export default function Page() {
    const account = useAccount()
    const [getPayments] = useLazyGetProfitSharingVariantPaymentAmountsQuery()
    const [payments, setPayments] = useState<VariantPaymentAmounts[]>()

    useEffect(() => {
        if (!account) return
        getPayments(account.id).then(r => setPayments(r.data))

    }, [account, getPayments])

    if (!payments) return <div>Loading...</div>
    return <div>
        <ReferralTabs activeId={'profit-share'}/>
        <PageNameNew title={"Profit Sharing Summary"}/>
            {payments.map(p => <div key={p.variant.id}>
                {p.amounts.map(a => <div key={a.type}>
                    {a.amounts.map(amount => <div key={amount.currency}>
                        <div>{a.type} {amount.amount} {amount.currency}</div>
                    </div>)}
                </div>)}
            </div>)}
    </div>


}
