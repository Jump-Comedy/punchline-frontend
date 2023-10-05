"use client"
import {useReferredAccountSummary} from "../../../../../hooks/referred-accounts-summary";
import TableWrapper from "../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../components/tables/table-column";
import {formatAmount} from "../../../../../utils/price";
import {ReferralTabs} from "../../../../../components/referral-tabs";
import {PageName} from "../../../../../components/page-name";

export default function Page() {
    const {referredAccountTotals} = useReferredAccountSummary()

    if (!referredAccountTotals) return <></>

    return <div>
        <ReferralTabs activeId={'summary'}/>
        <PageName title={"Referred Accounts"}/>
        <TableWrapper>
            <thead>
                <tr>
                    <TableColumn heading={true}>
                        Account Name
                    </TableColumn>
                    <TableColumn heading={true}>
                        Amount
                    </TableColumn>
                </tr>
            </thead>
            <tbody>
                {referredAccountTotals.map(rat => <tr key={rat.account.id}>
                    <TableColumn>
                        {rat.account.name}
                    </TableColumn>
                    <TableColumn>
                        {rat.amounts.map(a => <div key={a.currency} className={"badge"}>
                            {formatAmount(a.currency, a.amount)}
                        </div>)}
                    </TableColumn>
                </tr>)}
            </tbody>
        </TableWrapper>
    </div>


}