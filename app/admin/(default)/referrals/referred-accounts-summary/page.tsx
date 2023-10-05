"use client"
import {useReferredAccountSummary} from "../../../../../hooks/referred-accounts-summary";
import TableWrapper from "../../../../../components/tables/table-wrapper";
import TableColumn from "../../../../../components/tables/table-column";
import {formatAmount} from "../../../../../utils/price";

export default function Page() {
    const {referredAccountTotals} = useReferredAccountSummary()

    if (!referredAccountTotals) return <></>

    return <div>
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